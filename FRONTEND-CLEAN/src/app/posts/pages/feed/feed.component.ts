import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.css']
})
export class FeedComponent implements OnInit {

  posts: Post[] = [];
  loading = true;

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadFeed();
  }

  loadFeed() {
    this.postService.getFeed().subscribe({
      next: data => {
        this.posts = data;
        this.loading = false;
      },
      error: err => console.error(err)
    });
  }

  like(postId: string) {
    this.postService.like(postId).subscribe({
      next: () => this.loadFeed()
    });
  }
}
