import { Component } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-post',
  templateUrl: './create-post.component.html',
  styleUrls: ['./create-post.component.css']
})
export class CreatePostComponent {

  content = '';
  mediaUrl = '';

  constructor(
    private postService: PostService,
    private router: Router
  ) {}

  publish() {
    this.postService.create({
      content: this.content,
      mediaUrl: this.mediaUrl ? this.mediaUrl : undefined
    }).subscribe({
      next: () => this.router.navigate(['/posts/feed']),
      error: err => console.error(err)
    });
  }
}
