import { Injectable } from '@angular/core';
import Parse from 'parse';
import { ParseService } from './parse.service';

export interface OpenContentReport {
  reportId: string;
  photoPostId: string;
  createdAt?: string;
  imageUrl: string;
  caption: string;
  authorId: string;
  authorName: string;
  reporterName: string;
  photoMissing: boolean;
}

@Injectable({ providedIn: 'root' })
export class ContentModerationService {
  constructor(private readonly parseService: ParseService) {
    this.parseService.init();
  }

  async isModerator(): Promise<boolean> {
    const result = await Parse.Cloud.run('getMyModerationAccess', {});
    return result?.moderator === true;
  }

  async listOpen(): Promise<OpenContentReport[]> {
    const result = await Parse.Cloud.run('listOpenContentReports', {});
    const rows = Array.isArray(result?.reports) ? result.reports : [];
    return rows.map((row: Record<string, unknown>) => this.mapReport(row));
  }

  async removePhoto(reportId: string): Promise<void> {
    await Parse.Cloud.run('removeReportedPhoto', { reportId });
  }

  async dismiss(reportId: string): Promise<void> {
    await Parse.Cloud.run('dismissContentReport', { reportId });
  }

  async restrictAuthor(reportId: string): Promise<void> {
    await Parse.Cloud.run('restrictReportedAuthor', { reportId });
  }

  private mapReport(row: Record<string, unknown>): OpenContentReport {
    return {
      reportId: String(row['reportId'] || ''),
      photoPostId: String(row['photoPostId'] || ''),
      createdAt: row['createdAt'] ? String(row['createdAt']) : undefined,
      imageUrl: String(row['imageUrl'] || ''),
      caption: String(row['caption'] || ''),
      authorId: String(row['authorId'] || ''),
      authorName: String(row['authorName'] || ''),
      reporterName: String(row['reporterName'] || ''),
      photoMissing: row['photoMissing'] === true,
    };
  }
}
