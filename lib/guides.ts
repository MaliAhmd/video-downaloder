import type { PlatformKey } from "./platforms";

export interface GuideSection {
  heading: string;
  paragraphs?: readonly string[];
  steps?: readonly string[];
  bullets?: readonly string[];
}

export interface Guide {
  slug: string;
  /** Page <title> (the site name is appended by the title template). */
  metaTitle: string;
  /** On-page H1. */
  title: string;
  description: string;
  introduction: string;
  platform: PlatformKey;
  keywords: readonly string[];
  sections: readonly GuideSection[];
}

/** Bump when guide content changes in a meaningful way. Used for sitemap and Article dates. */
export const GUIDES_UPDATED = "2026-12-11";

export const guides: readonly Guide[] = [
  {
    slug: "download-youtube-shorts",
    metaTitle: "How to Download YouTube Shorts as MP4",
    title: "How to Download YouTube Shorts",
    description:
      "Step-by-step guide to saving a public YouTube Short as an MP4 file on iPhone, Android or desktop, including what to do when a Short won't load.",
    introduction:
      "YouTube Shorts are vertical videos that live at their own address, which trips up many downloaders. This guide shows how to copy the right link, which quality to expect, and what to check when a Short won't load.",
    platform: "youtube",
    keywords: ["download youtube shorts", "youtube shorts downloader", "save youtube shorts mp4", "youtube shorts to mp4"],
    sections: [
      {
        heading: "What you need first",
        paragraphs: [
          "A public YouTube Short, and its link. Shorts have their own address that looks like youtube.com/shorts/ followed by an 11-character ID. Vidspry also accepts the normal watch?v= form and the short youtu.be links, and it converts all of them to the same format before processing.",
          "Private and members-only Shorts can't be downloaded, because the server has no access to them. If you can only see a Short while signed in, Vidspry can't see it either.",
        ],
      },
      {
        heading: "Download a Short, step by step",
        steps: [
          "Open the Short in the YouTube app or in your browser.",
          "Tap Share, then Copy link. On desktop, copy the address from the address bar instead.",
          "Open the YouTube downloader page on Vidspry and paste the link into the field.",
          "Press Generate. After a few seconds you will see the thumbnail, the title and the available formats.",
          "Choose the quality you want, then press Download. Vidspry prepares the file on its server first, so the button shows a short preparing state before your browser starts saving.",
        ],
      },
      {
        heading: "What quality to expect",
        paragraphs: [
          "Shorts are recorded vertically, so a Short listed as 1080p is 1080 pixels wide and 1920 tall. The quality list is built from the streams YouTube actually publishes for that video. If the creator uploaded in a lower resolution, higher options simply won't appear.",
          "Video options are delivered as MP4 so they play in the default player on iPhone, Android, Windows and macOS. If you only want the sound, pick the audio option, which is delivered as MP3.",
        ],
      },
      {
        heading: "Where the file ends up",
        bullets: [
          "iPhone and iPad: Safari saves it to the Downloads folder in the Files app. Open the file and use Share, then Save Video, to move it to Photos.",
          "Android: Chrome saves to Downloads. Your gallery app usually shows it within a minute.",
          "Windows and macOS: your browser's default Downloads folder.",
        ],
      },
      {
        heading: "If a Short will not load",
        bullets: [
          "Make sure the Short is public and still available. Removed or age-restricted Shorts return an error.",
          "Copy the link of the individual Short, not a channel page or the Shorts feed.",
          "Wait a moment and try again. Very new uploads can take a little while to expose all their formats.",
          "Try another quality. Occasionally one stream is unavailable while another works.",
        ],
      },
      {
        heading: "Use downloads responsibly",
        paragraphs: [
          "Only download Shorts you made, that you have permission to save, or that the creator has made available for reuse. Downloading someone else's work and reposting it without permission can break copyright law and YouTube's terms.",
        ],
      },
    ],
  },
  {
    slug: "youtube-to-mp3",
    metaTitle: "YouTube to MP3: Save Audio From a YouTube Video",
    title: "How to Convert a YouTube Video to MP3",
    description:
      "Learn how to extract the audio from a public YouTube video as an MP3 file, what affects the sound quality, and how to fix common problems.",
    introduction:
      "Sometimes you only need the sound: a lecture, a podcast episode, a piece of music you have the right to keep. This guide explains how audio extraction works on Vidspry and what limits the quality you get.",
    platform: "youtube",
    keywords: ["youtube to mp3", "convert youtube to mp3", "youtube audio downloader", "extract audio from youtube"],
    sections: [
      {
        heading: "How the conversion works",
        paragraphs: [
          "YouTube publishes the audio of a video as its own stream, separate from the picture. Vidspry downloads that audio stream on its server and converts it to MP3, so you receive a single audio file instead of a video.",
          "Because the conversion starts from a compressed stream, an MP3 cannot sound better than the audio YouTube published. A clear recording stays clear, but a low-quality upload will still sound low-quality after conversion.",
        ],
      },
      {
        heading: "Convert a video to MP3, step by step",
        steps: [
          "Copy the link of the public YouTube video from the address bar, or use Share then Copy link in the app.",
          "Paste it into the field on the YouTube downloader page and press Generate.",
          "In the list of formats, choose the Audio option instead of a video resolution.",
          "Press Download and wait while the file is prepared. When it is ready your browser saves a file ending in .mp3.",
        ],
      },
      {
        heading: "What decides the sound quality",
        bullets: [
          "The original upload. Studio-quality music keeps more detail than a phone recording of a concert.",
          "The audio stream YouTube serves for that video. It varies per video and is outside your control.",
          "Your listening setup. Differences between formats matter far less on phone speakers than on good headphones.",
        ],
      },
      {
        heading: "MP3 or the original video?",
        paragraphs: [
          "Choose MP3 when you want a file that plays everywhere, takes little space and works in any music player or podcast app. Choose a video option if you also want the picture, for example for a recorded talk with slides.",
        ],
      },
      {
        heading: "Common problems",
        bullets: [
          "The audio option is missing: the video may be live, private or restricted. Only finished, public videos are supported.",
          "The download is slow to start: long videos take longer to convert, and the button shows a preparing state while it works. Keep the tab open.",
          "The file has no title tag: Vidspry names the file after the video title and does not edit music tags. Use a tag editor if you want artist and album information.",
        ],
      },
      {
        heading: "Copyright",
        paragraphs: [
          "Music, podcasts and talks are usually protected. Convert audio only when you own it, when the creator allows it, or when the licence permits personal copies.",
        ],
      },
    ],
  },
  {
    slug: "download-instagram-reels",
    metaTitle: "How to Download Instagram Reels as MP4",
    title: "How to Download Instagram Reels",
    description:
      "How to save a public Instagram Reel or video post as an MP4 on your phone or computer, and why private accounts and Stories are not supported.",
    introduction:
      "Instagram does not offer a download button for other people's Reels. This guide shows how to save a public Reel or video post, and explains what is and is not possible.",
    platform: "instagram",
    keywords: ["download instagram reels", "instagram reels downloader", "save instagram video", "instagram video to mp4"],
    sections: [
      {
        heading: "What works and what does not",
        paragraphs: [
          "Vidspry can read Reels and video posts from public accounts. It does not sign in to Instagram, so anything that needs a login is out of reach: private accounts, Stories, and posts shared only with followers.",
          "If you can open the post in a private browser window without logging in, there is a good chance Vidspry can download it. If Instagram asks you to log in first, it can't.",
        ],
      },
      {
        heading: "Download a Reel, step by step",
        steps: [
          "In the Instagram app, open the Reel and tap the paper-plane Share icon.",
          "Choose Copy link. On a computer, copy the address of the Reel from the address bar.",
          "Open the Instagram downloader page on Vidspry and paste the link.",
          "Press Generate, choose a video option, then press Download.",
        ],
      },
      {
        heading: "Which links are accepted",
        bullets: [
          "Reels: instagram.com/reel/… and the older instagram.com/reels/… form.",
          "Video posts: instagram.com/p/… when the post contains a video.",
          "IGTV links: instagram.com/tv/….",
          "Tracking parameters such as igsh or utm_source are removed automatically, so you can paste the link exactly as Instagram gave it to you.",
        ],
      },
      {
        heading: "Photos and carousels",
        paragraphs: [
          "Vidspry is built around video and audio. When a post has no video, it may offer the cover image as a JPG instead. Multi-image carousels are not downloaded as full sets.",
        ],
      },
      {
        heading: "If a Reel will not download",
        bullets: [
          "Check that the account is public. Instagram reports private and login-gated posts the same way, as an authentication problem.",
          "Make sure you copied the Reel itself rather than a profile or the Reels tab.",
          "Instagram changes how it serves media regularly. If a public Reel fails now, try again later.",
        ],
      },
      {
        heading: "Respect the creator",
        paragraphs: [
          "A Reel belongs to whoever made it. Save it for personal viewing, or ask for permission before you repost it, edit it or use it commercially.",
        ],
      },
    ],
  },
  {
    slug: "download-tiktok-videos",
    metaTitle: "How to Download TikTok Videos From a Link (MP4)",
    title: "How to Download TikTok Videos",
    description:
      "Save a public TikTok video as an MP4 from a share link, including short vm.tiktok.com links, and understand how photo posts are handled.",
    introduction:
      "TikTok's built-in Save option can be switched off by the creator. This guide shows how to save a public TikTok from its link instead, and what to expect from different kinds of posts.",
    platform: "tiktok",
    keywords: ["download tiktok videos", "tiktok video downloader", "save tiktok video mp4", "tiktok link downloader"],
    sections: [
      {
        heading: "Get the link",
        paragraphs: [
          "Open the TikTok, tap Share, then Copy link. Links from the app usually look like vm.tiktok.com/… or vt.tiktok.com/…, which are short forwarding addresses. Vidspry follows these automatically to the real video page, so you can paste them as they are.",
        ],
      },
      {
        heading: "Download a TikTok, step by step",
        steps: [
          "Copy the TikTok link from the app or from the address bar.",
          "Paste it into the field on the TikTok downloader page and press Generate.",
          "Pick the MP4 option, or the audio option if you only want the sound.",
          "Press Download. The file is prepared on the server and then saved to your device.",
        ],
      },
      {
        heading: "Photo posts and slideshows",
        paragraphs: [
          "TikTok photo posts use a /photo/ address instead of /video/. Vidspry converts the address so it can read the post, and offers the cover image as a JPG along with the post's audio. It does not bundle every slide of a slideshow into one download.",
        ],
      },
      {
        heading: "Quality",
        paragraphs: [
          "The options come from whatever streams TikTok publishes for that clip. Videos recorded in high resolution can offer several choices, while others expose only one. What you see in the list is what is available for that specific video.",
        ],
      },
      {
        heading: "Troubleshooting",
        bullets: [
          "Private accounts and videos limited to friends cannot be downloaded.",
          "Videos removed by the creator or by TikTok return an unavailable error.",
          "Region-limited videos can fail when the server's location cannot view them.",
          "If a short link does not work, open it in your browser first and paste the full address instead.",
        ],
      },
      {
        heading: "Credit and permission",
        paragraphs: [
          "Download TikToks for personal use, or with the creator's permission. If you share a clip, credit the creator and respect any rules on their profile.",
        ],
      },
    ],
  },
  {
    slug: "download-facebook-videos",
    metaTitle: "How to Download Facebook Videos (Public & Reels)",
    title: "How to Download Facebook Videos",
    description:
      "How to save a public Facebook video, Watch video or Reel as an MP4 on mobile or desktop, and why friends-only videos cannot be downloaded.",
    introduction:
      "Facebook videos can be hard to save because the link you see in the app is not always the link of the video itself. This guide shows how to find the right link and save a public video.",
    platform: "facebook",
    keywords: ["download facebook videos", "facebook video downloader", "save facebook video mp4", "facebook reels download"],
    sections: [
      {
        heading: "Which Facebook videos can be saved",
        paragraphs: [
          "Videos on public pages, Facebook Watch and public Reels can usually be downloaded. Videos shared only with friends, in private groups or on private profiles cannot, because Vidspry does not sign in to Facebook and so cannot see them.",
          "A quick test is to open the link in a private browser window. If the video plays without logging in, it is public.",
        ],
      },
      {
        heading: "Find the right link",
        steps: [
          "Tap the Share button under the video.",
          "Choose Copy link. In the Facebook app this gives you the address of that video.",
          "On a computer, right-click the video's timestamp, or click it to open the video on its own page, then copy the address from the address bar.",
        ],
      },
      {
        heading: "Download it, step by step",
        steps: [
          "Open the Facebook downloader page on Vidspry.",
          "Paste the link into the field and press Generate.",
          "Choose a quality. Facebook usually offers a normal-quality and a higher-quality version.",
          "Press Download and wait for the file to be prepared.",
        ],
      },
      {
        heading: "Links that cause trouble",
        bullets: [
          "A link to a whole page, profile or group will not work. You need the address of one video.",
          "Links that open the Facebook app instead of a page, such as some fb.watch short links, usually still work. If one does not, open it in a browser and copy the final address.",
          "Live broadcasts that are still running cannot be saved until the broadcast has ended and been published as a normal video.",
        ],
      },
      {
        heading: "Quality",
        paragraphs: [
          "Facebook compresses uploads, so the best option is often 720p or 1080p at most, and older videos may only offer standard definition. The list in Vidspry reflects what Facebook publishes for that video.",
        ],
      },
      {
        heading: "Privacy and permission",
        paragraphs: [
          "Videos often show other people. Only download what you are entitled to keep, and do not repost footage of someone without their consent.",
        ],
      },
    ],
  },
  {
    slug: "download-twitter-x-videos",
    metaTitle: "How to Download Twitter (X) Videos & GIFs",
    title: "How to Download Twitter (X) Videos",
    description:
      "How to save a video or GIF from a public tweet on X as an MP4 using just the post link, on iPhone, Android or desktop.",
    introduction:
      "X, formerly Twitter, has no save button for videos in other people's posts. This guide shows how to save a video or animated GIF from a public post using only its link.",
    platform: "x",
    keywords: ["download twitter videos", "x video downloader", "twitter gif to mp4", "save video from tweet"],
    sections: [
      {
        heading: "Copy the post link",
        paragraphs: [
          "Open the post that contains the video, tap the Share icon, and choose Copy link. The address looks like x.com/username/status/ followed by a long number. Older twitter.com links work too.",
          "Link the post itself, not the profile. If a post quotes or replies to another post, copy the address of the one that actually holds the video.",
        ],
      },
      {
        heading: "Download it, step by step",
        steps: [
          "Open the X (Twitter) downloader page on Vidspry.",
          "Paste the post link and press Generate.",
          "Choose one of the video qualities, then press Download.",
        ],
      },
      {
        heading: "Videos and GIFs",
        paragraphs: [
          "X stores animated GIFs as short looping MP4 files, not as real GIF images. When you save one, you get a small MP4 that loops in most players. That is why it is much smaller than a classic GIF.",
          "Regular videos are offered in whatever resolutions the poster uploaded, up to what X publishes for that clip.",
        ],
      },
      {
        heading: "What cannot be downloaded",
        bullets: [
          "Posts from protected (private) accounts.",
          "Posts that were deleted after you copied the link.",
          "Videos behind a login wall or age check that the server cannot pass.",
          "Spaces and live broadcasts that have not been saved as normal videos.",
        ],
      },
      {
        heading: "Credit the author",
        paragraphs: [
          "A post belongs to the person who made it. If you reshare a video you saved, credit them and make sure you are allowed to reuse it.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
