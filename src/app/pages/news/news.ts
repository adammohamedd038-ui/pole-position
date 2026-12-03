import { Component, signal } from '@angular/core';

interface Post {
  id: number;
  image: string;
  caption: string;
  likes: number;
  liked: boolean;
  comments: string[];
}

@Component({
  selector: 'app-news',
  templateUrl: './news.html',
  styleUrl: './news.css',
})
export class News {
  isAdmin = signal(true); // demo only, the real role will come from the backend
  posts = signal<Post[]>([]);
  image = signal('');
  error = signal('');

  pickImage(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.image.set('');
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      this.error.set('Choose an image smaller than 2MB.');
      return;
    }
    this.error.set('');
    const reader = new FileReader();
    reader.onload = () => this.image.set(reader.result as string);
    reader.readAsDataURL(file);
  }

  publish(caption: HTMLTextAreaElement, file: HTMLInputElement) {
    const text = caption.value.trim();
    if (!this.image() || !text) {
      this.error.set('Image and caption are required.');
      return;
    }
    const post: Post = { id: Date.now(), image: this.image(), caption: text, likes: 0, liked: false, comments: [] };
    this.posts.update(list => [post, ...list]);
    caption.value = '';
    file.value = '';
    this.image.set('');
    this.error.set('');
  }

  toggleLike(id: number) {
    this.posts.update(list => list.map(p =>
      p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p));
  }

  addComment(id: number, input: HTMLInputElement) {
    const text = input.value.trim();
    if (!text) return;
    this.posts.update(list => list.map(p =>
      p.id === id ? { ...p, comments: [...p.comments, text] } : p));
    input.value = '';
  }

  remove(id: number) {
    this.posts.update(list => list.filter(p => p.id !== id));
  }
}