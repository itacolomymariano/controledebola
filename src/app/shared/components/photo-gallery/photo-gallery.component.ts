import { LocaleRefreshDirective } from '../../directives/locale-refresh.directive';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { LoadingController, ToastController, AlertController } from '@ionic/angular';
import { Share } from '@capacitor/share';
import {
  PhotoPostComment,
  PhotoPostItem,
  PhotoPostReactionCounts,
  PhotoPostReactionKind,
  PhotoPostSubjectKind,
} from '../../../core/models/photo-post.model';
import { AuthService } from '../../../core/services/auth.service';
import { I18nService } from '../../../core/services/i18n.service';
import { ImageLightboxService } from '../../../core/services/image-lightbox.service';
import { PhotoPostService } from '../../../core/services/photo-post.service';
import { parseErrorMessage } from '../../../core/utils/parse-error.util';
import { commentDisciplineViolation } from '../../../core/utils/comment-discipline.util';

@Component({
  selector: 'app-photo-gallery',
  templateUrl: './photo-gallery.component.html',
  styleUrls: ['./photo-gallery.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [LocaleRefreshDirective],
  standalone: false,
})
export class PhotoGalleryComponent implements OnChanges {
  @Input() subjectKind: PhotoPostSubjectKind = 'event';
  @Input() subjectId = '';
  @Input() includeEventPhotos = false;
  @Input() compact = false;

  readonly reactionKinds: Array<{
    kind: PhotoPostReactionKind;
    icon: string;
    labelKey: string;
  }> = [
    { kind: 'like', icon: 'heart', labelKey: 'photoPost.reaction.like' },
    { kind: 'gol', icon: 'football', labelKey: 'photoPost.reaction.gol' },
    { kind: 'garra', icon: 'flame', labelKey: 'photoPost.reaction.garra' },
    { kind: 'risada', icon: 'happy', labelKey: 'photoPost.reaction.risada' },
  ];

  posts: PhotoPostItem[] = [];
  canPost = false;
  canReact = false;
  cloudAvailable = true;
  loading = false;
  captionDraft = '';
  commentDrafts: Record<string, string> = {};
  busy = false;

  constructor(
    private readonly photoPostService: PhotoPostService,
    private readonly auth: AuthService,
    private readonly imageLightbox: ImageLightboxService,
    private readonly loadingCtrl: LoadingController,
    private readonly toastCtrl: ToastController,
    private readonly alertCtrl: AlertController,
    private readonly i18n: I18nService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['subjectId'] || changes['subjectKind'] || changes['includeEventPhotos']) {
      void this.reload();
    }
  }

  get currentUserId(): string {
    return this.auth.getCurrentUser()?.id || '';
  }

  get showReactionBar(): boolean {
    return true;
  }

  canInteract(post: PhotoPostItem): boolean {
    return post.canReact !== false;
  }

  reactionCount(post: PhotoPostItem, kind: PhotoPostReactionKind): number {
    return post.reactionCounts?.[kind] ?? 0;
  }

  canDeletePost(post: PhotoPostItem): boolean {
    if (!this.currentUserId) return false;
    if (post.authorId === this.currentUserId) return true;
    return this.canPost;
  }

  async reload(): Promise<void> {
    const id = String(this.subjectId || '').trim();
    if (!id) {
      this.posts = [];
      this.canPost = false;
      this.canReact = false;
      this.cdr.markForCheck();
      return;
    }
    this.loading = true;
    this.cdr.markForCheck();
    try {
      const result = await this.photoPostService.list(this.subjectKind, id, {
        includeEventPhotos: this.includeEventPhotos,
      });
      this.posts = result.posts;
      this.canPost = result.canPost;
      this.canReact = result.canReact;
      this.cloudAvailable = result.cloudAvailable;
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  openImage(post: PhotoPostItem): void {
    void this.imageLightbox.open(post.imageUrl, post.authorName || this.i18n.t('photoPost.imageAlt'));
  }

  async onImageSelected(file: File): Promise<void> {
    if (!this.canPost || this.busy) return;
    const caption = this.captionDraft.trim();
    const violation = caption ? commentDisciplineViolation(caption) : null;
    if (violation) {
      const toast = await this.toastCtrl.create({
        message: this.i18n.t(violation),
        duration: 3500,
        color: 'warning',
      });
      await toast.present();
      return;
    }
    const loader = await this.loadingCtrl.create({
      message: this.i18n.t('photoPost.publishing'),
    });
    await loader.present();
    this.busy = true;
    this.cdr.markForCheck();
    try {
      const post = await this.photoPostService.publish(
        this.subjectKind,
        this.subjectId,
        file,
        caption || undefined
      );
      this.posts = [post, ...this.posts];
      this.captionDraft = '';
      const toast = await this.toastCtrl.create({
        message: this.i18n.t('photoPost.published'),
        duration: 2000,
        color: 'success',
      });
      await toast.present();
    } catch (error: unknown) {
      const toast = await this.toastCtrl.create({
        message: parseErrorMessage(error),
        duration: 3500,
        color: 'danger',
      });
      await toast.present();
    } finally {
      this.busy = false;
      await loader.dismiss();
      this.cdr.markForCheck();
    }
  }

  async deletePost(post: PhotoPostItem): Promise<void> {
    if (!this.canDeletePost(post) || this.busy) return;
    this.busy = true;
    this.cdr.markForCheck();
    try {
      await this.photoPostService.remove(post.objectId);
      this.posts = this.posts.filter((row) => row.objectId !== post.objectId);
    } catch (error: unknown) {
      const toast = await this.toastCtrl.create({
        message: parseErrorMessage(error),
        duration: 3500,
        color: 'danger',
      });
      await toast.present();
    } finally {
      this.busy = false;
      this.cdr.markForCheck();
    }
  }

  async toggleReaction(post: PhotoPostItem, kind: PhotoPostReactionKind): Promise<void> {
    if (!this.canInteract(post) || this.busy || !post.objectId) return;
    const priorMy = post.myReaction ?? null;
    const priorCounts: PhotoPostReactionCounts = post.reactionCounts
      ? { ...post.reactionCounts }
      : { like: 0, gol: 0, garra: 0, risada: 0 };
    const nextKind = priorMy === kind ? null : kind;
    const optimisticCounts = { ...priorCounts };
    if (priorMy === kind) {
      optimisticCounts[kind] = Math.max(0, optimisticCounts[kind] - 1);
      post.myReaction = null;
    } else {
      if (priorMy) {
        optimisticCounts[priorMy] = Math.max(0, optimisticCounts[priorMy] - 1);
      }
      optimisticCounts[kind] += 1;
      post.myReaction = kind;
    }
    post.reactionCounts = optimisticCounts;
    this.busy = true;
    this.cdr.markForCheck();
    try {
      const result = await this.photoPostService.setPhotoReaction(post.objectId, nextKind);
      post.myReaction = result.myReaction;
      post.reactionCounts = result.reactionCounts;
    } catch (error: unknown) {
      post.myReaction = priorMy;
      post.reactionCounts = priorCounts;
      const toast = await this.toastCtrl.create({
        message: parseErrorMessage(error),
        duration: 3500,
        color: 'danger',
      });
      await toast.present();
    } finally {
      this.busy = false;
      this.cdr.markForCheck();
    }
  }

  async reportPost(post: PhotoPostItem): Promise<void> {
    if (this.busy || !post.objectId) return;
    const alert = await this.alertCtrl.create({
      header: this.i18n.t('photoPost.reportTitle'),
      message: this.i18n.t('photoPost.reportExplain'),
      buttons: [
        { text: this.i18n.t('common.cancel'), role: 'cancel' },
        { text: this.i18n.t('photoPost.reportConfirm'), role: 'confirm' },
      ],
    });
    await alert.present();
    const { role } = await alert.onDidDismiss();
    if (role !== 'confirm') return;
    this.busy = true;
    this.cdr.markForCheck();
    try {
      await this.photoPostService.report(post.objectId);
      this.posts = this.posts.filter((row) => row.objectId !== post.objectId);
      const toast = await this.toastCtrl.create({
        message: this.i18n.t('photoPost.reported'),
        duration: 2500,
        color: 'success',
      });
      await toast.present();
    } catch (error: unknown) {
      const toast = await this.toastCtrl.create({
        message: parseErrorMessage(error),
        duration: 3500,
        color: 'danger',
      });
      await toast.present();
    } finally {
      this.busy = false;
      this.cdr.markForCheck();
    }
  }

  async sharePost(post: PhotoPostItem): Promise<void> {
    if (!post.imageUrl) return;
    const text = [post.authorName, post.caption].filter((part) => String(part || '').trim()).join(' — ');
    try {
      await Share.share({
        title: this.i18n.t('photoPost.shareTitle'),
        text: text || this.i18n.t('photoPost.shareTitle'),
        url: post.imageUrl,
        dialogTitle: this.i18n.t('photoPost.share'),
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error || '');
      if (/cancel/i.test(message)) return;
      const toast = await this.toastCtrl.create({
        message: parseErrorMessage(error),
        duration: 3500,
        color: 'danger',
      });
      await toast.present();
    }
  }

  commentDraft(post: PhotoPostItem): string {
    return this.commentDrafts[post.objectId] || '';
  }

  postedWhen(post: PhotoPostItem): string {
    if (!post.createdAt) return '';
    const date = new Date(post.createdAt);
    if (Number.isNaN(date.getTime())) return '';
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  onCommentInput(post: PhotoPostItem, value: string | null | undefined): void {
    this.commentDrafts[post.objectId] = String(value || '');
  }

  async addComment(post: PhotoPostItem): Promise<void> {
    if (!this.canInteract(post) || this.busy || !post.objectId) return;
    const text = this.commentDraft(post).trim();
    if (!text) return;
    const violation = commentDisciplineViolation(text);
    if (violation) {
      const toast = await this.toastCtrl.create({
        message: this.i18n.t(violation),
        duration: 3500,
        color: 'warning',
      });
      await toast.present();
      return;
    }
    this.busy = true;
    this.cdr.markForCheck();
    try {
      const comment = await this.photoPostService.addComment(post.objectId, text);
      post.comments = [...(post.comments || []), comment];
      this.commentDrafts[post.objectId] = '';
    } catch (error: unknown) {
      const toast = await this.toastCtrl.create({
        message: parseErrorMessage(error),
        duration: 3500,
        color: 'danger',
      });
      await toast.present();
    } finally {
      this.busy = false;
      this.cdr.markForCheck();
    }
  }

  async deleteComment(post: PhotoPostItem, comment: PhotoPostComment): Promise<void> {
    if (this.busy || !comment.objectId || comment.authorId !== this.currentUserId) return;
    this.busy = true;
    this.cdr.markForCheck();
    try {
      await this.photoPostService.deleteComment(comment.objectId);
      post.comments = (post.comments || []).filter((row) => row.objectId !== comment.objectId);
    } catch (error: unknown) {
      const toast = await this.toastCtrl.create({
        message: parseErrorMessage(error),
        duration: 3500,
        color: 'danger',
      });
      await toast.present();
    } finally {
      this.busy = false;
      this.cdr.markForCheck();
    }
  }
}