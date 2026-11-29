// YouTube Shorts Configuration
// To add a new short: Copy the YouTube video ID from the URL
// Format: https://youtube.com/shorts/{VIDEO_ID}
// Then add an entry below with id, link, and title

export interface YouTubeShort {
  id: string;
  link: string;
  title: string;
  description?: string;
}

export const YOUTUBE_SHORTS: YouTubeShort[] = [
  {
    id: 'ulm6tNOn0nM',
    link: 'https://youtube.com/shorts/ulm6tNOn0nM?si=TUo0eL-w7Mpt9gca',
    title: 'Short Video 1',
    description: 'Educational content',
  },
  {
    id: 'd15fX_QPJKo',
    link: 'https://youtube.com/shorts/d15fX_QPJKo?si=XsYiNR9XY7tNQMc2',
    title: 'Short Video 2',
    description: 'Student success story',
  },
  {
    id: '8YwA46evd2g',
    link: 'https://youtube.com/shorts/8YwA46evd2g?si=eBN_mte38Zf6kq8n',
    title: 'Short Video 3',
    description: 'Course highlights',
  },
  {
    id: 'wCE-xkYrJvc',
    link: 'https://www.youtube.com/shorts/wCE-xkYrJvc?feature=share',
    title: 'Short Video 4',
    description: 'Placement updates',
  },
  {
    id: 'UMyVk8QSbqg',
    link: 'https://www.youtube.com/shorts/UMyVk8QSbqg?feature=share',
    title: 'Short Video 5',
    description: 'Oops interview preparation',
  }
];

// ===== HOW TO ADD NEW VIDEOS =====
// 1. Go to your YouTube short video
// 2. Click Share and copy the full link
// 3. Extract the VIDEO_ID from the URL (the part after /shorts/)
// 4. Add a new object to YOUTUBE_SHORTS array:
//
// Example:
// {
//   id: 'YOUR_VIDEO_ID_HERE',
//   link: 'https://youtube.com/shorts/YOUR_VIDEO_ID_HERE',
//   title: 'Your Video Title',
//   description: 'Optional: Brief description',
// }
//
// The component will automatically display all videos in the array!
