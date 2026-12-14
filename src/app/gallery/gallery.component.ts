import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Photo {
  src: string;
  alt: string;
  title: string;
  description: string;
  location?: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  photos: Photo[] = [
    {
      src: 'assets/images/frontPic.jpg',
      alt: 'Yulong Snow Mountain',
      title: 'Yulong Snow Mountain',
      description: 'Clouds gather around the peaks above Lijiang, China.',
      location: 'Lijiang, China'
    },
    {
      src: 'assets/images/anotherPic.jpg',
      alt: 'A green mountain reflected in turquoise water',
      title: 'Mountain reflections',
      description: 'A line of trees separates the mountain from its reflection.',
      location: ''
    }
  ];

  selectedPhoto: Photo | null = null;
}
