import {
  User,
  FeatureFlags,
  ImageAsset,
  Sermon,
  ChurchEvent,
  StaffMember,
  Elder,
  MinistryLeaderItem,
  RegularProgram,
  AnnualEvent,
  ChurchValue,
  ChurchBelief,
  Ministry,
  PrayerRequest,
  AuditLog
} from '../types';

export const IMAGE_SLOTS = [
  'Hero Background',
  'Community Fellowship',
  'Worship Service',
  'Youth Fellowship',
  'Prayer Hands',
  'Kids Ministry',
  'Church Picnic',
  'Special Celebration',
  'Church Logo',
  'Vision Poster'
] as const;

export const CHURCH_CONTACT = {
  name: 'Hendrina Alliance Church',
  street: '438 Ackermans Street',
  town: '1095 Hendrina, Mpumalanga',
  area: '1098 KwaZamokuhle, South Africa',
  phone: '(+27) 79 222 5255',
  officePhone: '(013) 205-1234',
  pastorCell: '(082) 555-6789',
  email: 'info@hendrinachurch.org',
  pastorEmail: 'pastor@hendrinachurch.org',
  prayerEmail: 'prayer@hendrinachurch.org',
  eldersEmail: 'elders@hendrinachurch.org',
  officeHours: 'Monday - Friday: 9:00 AM - 4:00 PM',
  sundayMorning: '9:00 AM',
  sundayContemporary: '11:00 AM',
  wednesdayTime: '6:00 PM / 7:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2908.007593450449!2d29.73032309831461!3d-26.13462820021731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1eebb592141d4807%3A0x241681cdb8a303d4!2sHendrina%20Alliance%20Church!5e1!3m2!1sen!2sza!4v1768624193833!5m2!1sen!2sza'
};

export const initialUsers: User[] = [
  {
    id: 'usr-1',
    name: 'Prophet Mfundo Masuku',
    email: 'pastor@hendrinachurch.org',
    role: 'super_admin',
    avatar: '/images/tacsa-logo.png',
    title: 'Prophet & Senior Pastor',
    status: 'active',
    lastLogin: 'Just now'
  },
  {
    id: 'usr-2',
    name: 'Pastor Sarah Mitchell',
    email: 'sarah@hendrinachurch.org',
    role: 'pastor_editor',
    avatar: '/images/tacsa-logo.png',
    title: 'Associate Pastor / Youth Ministry',
    status: 'active',
    lastLogin: '2 hours ago'
  },
  {
    id: 'usr-3',
    name: 'Mark Van Zyl',
    email: 'worship@hendrinachurch.org',
    role: 'media_manager',
    avatar: '/images/tacsa-logo.png',
    title: 'Worship & Media Lead',
    status: 'active',
    lastLogin: 'Yesterday'
  },
  {
    id: 'usr-4',
    name: 'Susan Mthembu',
    email: 'outreach@hendrinachurch.org',
    role: 'ministry_leader',
    avatar: '/images/tacsa-logo.png',
    title: 'Outreach Ministry Leader',
    status: 'active',
    lastLogin: '3 days ago'
  }
];

export const initialFeatureFlags: FeatureFlags = {
  heroFormula: 'formula-1',
  enableFillInTheBlankNotes: true,
  enableOnlineGiving: true,
  enableLiveStreamBanner: true,
  enableEventRSVP: true,
  enablePublicPrayerForm: true,
  valuesDisplayMode: 'grid',
  showAnnouncementBar: false,
  announcementText: 'Join us this Sunday at 9:00 AM & 11:00 AM for Worship at Hendrina Alliance Church!',
  announcementLinkText: 'Plan Your Visit',
  announcementUrl: '#services',
  enableKidsCheckinHighlight: true,
  enableMaintenanceBanner: false
};

export const initialImages: ImageAsset[] = [
  {
    id: 'img-logo',
    title: 'TACSA Official Church Logo',
    url: '/images/tacsa-logo.png',
    category: 'general',
    targetSlot: 'Church Logo',
    description: 'Official Hendrina Alliance Church / TACSA cross and fourfold diamond emblem.',
    uploadedAt: '2026-12-25',
    size: 'PNG (Official)'
  },
  {
    id: 'img-vision',
    title: 'Vision Statement Poster (Vector)',
    url: '/images/vision-poster.svg',
    category: 'general',
    targetSlot: 'Vision Poster',
    description: 'Clean vector recreation: Follow Jesus • Find Freedom • Discover Purpose • Make a Difference and Share the same.',
    uploadedAt: '2026-12-26',
    size: '600x600 SVG'
  },
  {
    id: 'img-hero-1',
    title: 'Sunday Worship Community',
    url: '/images/hero-worship.jpg',
    category: 'hero',
    targetSlot: 'Hero Background',
    description: 'Hendrina Alliance Church sanctuary congregation gathered for worship.',
    uploadedAt: '2026-12-27',
    size: '4:3 JPG'
  },
  {
    id: 'img-community',
    title: 'Mega Ladies Fellowship',
    url: '/images/community-fellowship.jpg',
    category: 'collage',
    targetSlot: 'Community Fellowship',
    description: 'Real Hendrina Alliance Church Mega Ladies gathered in our main sanctuary.',
    uploadedAt: '2027-01-01',
    size: '4:3 JPG'
  },
  {
    id: 'img-geometric',
    title: 'Blue-to-Crimson Geometric Banner BG',
    url: '/images/geometric-bg.jpg',
    category: 'general',
    description: 'Low-poly blue-to-crimson geometric background for CTA banners.',
    uploadedAt: '2026-12-25',
    size: 'Original JPG'
  },
  {
    id: 'img-worship',
    title: 'Worship Service Team',
    url: '/images/worship-service.jpg',
    category: 'sermon',
    targetSlot: 'Worship Service',
    description: 'Worship team leading praise in a warm sanctuary atmosphere.',
    uploadedAt: '2026-12-25',
    size: '16:9 JPG'
  },
  {
    id: 'img-youth',
    title: 'Youth Holding "GREAT"',
    url: '/images/youth-fellowship.jpg',
    category: 'ministry',
    targetSlot: 'Youth Fellowship',
    description: 'Hendrina Alliance Church youth celebrating joyfully on the sanctuary stage.',
    uploadedAt: '2027-01-01',
    size: '4:3 JPG'
  },
  {
    id: 'img-prayer',
    title: 'Hands in Prayer & Open Bible',
    url: '/images/prayer-hands.jpg',
    category: 'general',
    targetSlot: 'Prayer Hands',
    description: 'Peaceful hands joined in prayer beside an open Bible in morning light.',
    uploadedAt: '2026-12-25',
    size: '4:3 JPG'
  },
  {
    id: 'img-kids',
    title: "Children's Church Outside Our Sanctuary",
    url: '/images/kids-ministry.jpg',
    category: 'ministry',
    targetSlot: 'Kids Ministry',
    description: "Kids ministry gathered in front of the real Hendrina Alliance Church building.",
    uploadedAt: '2027-01-01',
    size: '4:3 JPG'
  },
  {
    id: 'img-mens-fellowship',
    title: "Mega Men's Fellowship",
    url: '/images/mens-fellowship.jpg',
    category: 'collage',
    description: "Hendrina Alliance Church men gathered in suits inside the main sanctuary.",
    uploadedAt: '2027-01-01',
    size: '3:2 JPG'
  },
  {
    id: 'img-ladies-celebration',
    title: 'Ladies Special Day Celebration',
    url: '/images/ladies-celebration.jpg',
    category: 'event',
    targetSlot: 'Special Celebration',
    description: 'Colourful hats and floral celebration during Mega Ladies Special Day.',
    uploadedAt: '2027-01-01',
    size: '4:3 JPG'
  },
  {
    id: 'img-family-soccer',
    title: 'Family Fun Day Soccer Teams',
    url: '/images/family-fun-soccer.jpg',
    category: 'event',
    description: 'Friendly soccer match bringing families and youth together outdoors.',
    uploadedAt: '2027-01-01',
    size: '4:3 JPG'
  },
  {
    id: 'img-bokaap-trip',
    title: 'Bo-Kaap Trip in Red Vision Shirts',
    url: '/images/bokaap-vision-trip.jpg',
    category: 'collage',
    description: 'Church members wearing red Hendrina Alliance Vision shirts on fellowship trip.',
    uploadedAt: '2027-01-01',
    size: '4:3 JPG'
  },
  {
    id: 'img-civic-prayer',
    title: 'Civic & Community Prayer Gathering',
    url: '/images/civic-prayer.jpg',
    category: 'event',
    description: 'Standing together in prayer for leaders and families across Hendrina.',
    uploadedAt: '2027-01-01',
    size: '4:3 JPG'
  },
  {
    id: 'img-sack-race',
    title: 'Family Fun Day Sack Race',
    url: '/images/family-fun-sack-race.jpg',
    category: 'event',
    targetSlot: 'Church Picnic',
    description: 'Laughter and energy during the outdoor Family Fun Day sack race.',
    uploadedAt: '2027-01-01',
    size: '3:4 JPG'
  },
  {
    id: 'img-jumping-castle',
    title: 'Kids Jumping Castle Fun',
    url: '/images/kids-jumping-castle.jpg',
    category: 'ministry',
    description: 'Children enjoying the jumping castle at Hendrina Alliance Family Fun Day.',
    uploadedAt: '2027-01-01',
    size: '3:4 JPG'
  },
  {
    id: 'img-kids-thumbs-up',
    title: 'Smiling Next Generation',
    url: '/images/kids-thumbs-up.jpg',
    category: 'ministry',
    description: 'Two joyful boys giving a thumbs-up at church Family Fun Day.',
    uploadedAt: '2027-01-01',
    size: '3:4 JPG'
  },
  {
    id: 'img-health-outreach',
    title: 'Community Health Screening Outreach',
    url: '/images/health-outreach.jpg',
    category: 'ministry',
    description: 'Practical blood-pressure screening outreach serving our local neighbours.',
    uploadedAt: '2027-01-01',
    size: '3:4 JPG'
  },
  {
    id: 'img-family-fellowship',
    title: 'Outdoor Family Fellowship',
    url: '/images/family-fun-fellowship.jpg',
    category: 'collage',
    description: 'Generations smiling and connecting outdoors during Family Fun Day.',
    uploadedAt: '2027-01-01',
    size: '3:4 JPG'
  }
];

export const initialSermons: Sermon[] = [
  {
    id: 'srm-1',
    title: 'Follow Jesus: Anchored in Hope',
    series: 'Follow Jesus • Find Freedom',
    speaker: 'Prophet Mfundo Masuku',
    speakerRole: 'Prophet & Senior Pastor',
    date: 'Sunday, 20 December 2026',
    scripture: 'Hebrews 6:18-20 & Hebrews 11:1-6',
    topic: 'Faith, Hope & Spiritual Purpose',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    thumbnail: '/images/worship-service.jpg',
    summary:
      'When life shakes everything around us, what keeps our soul secure? Scripture reminds us that we have an anchor for the soul, firm and secure in Christ Jesus.',
    fullDescription:
      'In this uplifting message, Prophet Mfundo Masuku unpacks what it truly means to follow Jesus, find lasting freedom, and discover God-given purpose. Learn practical steps to anchor your home, decisions, and prayer life in the unwavering promises of God.',
    isFeatured: true,
    fillInTheBlankNotes: [
      {
        id: 'note-1',
        prefixText: '1. Biblical faith is confidence in what we ',
        blankAnswer: 'hope',
        suffixText: ' for and assurance about what we do not see (Hebrews 11:1).'
      },
      {
        id: 'note-2',
        prefixText: '2. God gave both His promise and His oath so that we might be greatly ',
        blankAnswer: 'encouraged',
        suffixText: ' to take hold of the hope set before us (Hebrews 6:18).'
      },
      {
        id: 'note-3',
        prefixText: '3. An anchor does not stop the storm from blowing; it keeps us from ',
        blankAnswer: 'drifting',
        suffixText: ' away from God.'
      },
      {
        id: 'note-4',
        prefixText: '4. Jesus has entered heaven ahead of us as our eternal ',
        blankAnswer: 'High Priest',
        suffixText: ', securing direct access to the Father.'
      },
      {
        id: 'note-5',
        prefixText: '5. When doubts rise, fix your eyes on ',
        blankAnswer: 'Jesus',
        suffixText: ', the author and perfecter of our faith (Hebrews 12:2).'
      }
    ]
  },
  {
    id: 'srm-2',
    title: 'One Family, One Mission',
    series: 'Follow Jesus • Find Freedom',
    speaker: 'Pastor Sarah Mitchell',
    speakerRole: 'Associate Pastor / Youth Ministry',
    date: 'Sunday, 13 December 2026',
    scripture: '1 Corinthians 12:12-27 & Ephesians 4:11-16',
    topic: 'Unity, Community & Serving Together',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    thumbnail: '/images/community-fellowship.jpg',
    summary:
      'No believer is meant to walk alone. In Christ, every person has a unique gift to encourage our church family and bless Hendrina.',
    fullDescription:
      'Pastor Sarah shares a warm, practical teaching on belonging to the body of Christ. Discover how fellowship, hospitality, and active service transform lives and build lasting community in KwaZamokuhle and Hendrina.',
    isFeatured: false,
    fillInTheBlankNotes: [
      {
        id: 'note-2-1',
        prefixText: '1. You are not just a visitor in the church; you are a ',
        blankAnswer: 'member',
        suffixText: ' of the living body of Christ.'
      },
      {
        id: 'note-2-2',
        prefixText: '2. Spiritual gifts are given for the ',
        blankAnswer: 'common good',
        suffixText: ' of all believers (1 Cor 12:7).'
      }
    ]
  },
  {
    id: 'srm-3',
    title: 'The Power of Persistent Prayer',
    series: 'Living in Grace',
    speaker: 'Prophet Mfundo Masuku',
    speakerRole: 'Prophet & Senior Pastor',
    date: 'Sunday, 6 December 2026',
    scripture: 'Philippians 4:6-7 & James 5:16',
    topic: 'Prayer, Intercession & Peace',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    thumbnail: '/images/prayer-hands.jpg',
    summary:
      'Discover how fervent, trusting prayer invites God’s peace into every family, workplace, and burden.',
    fullDescription:
      'Prayer is the lifeline of Hendrina Alliance Church. In this sermon, Prophet Mfundo Masuku walks through Philippians 4:6-7, showing how bringing every concern to God with thanksgiving guards our hearts and minds in Christ Jesus.',
    isFeatured: false,
    fillInTheBlankNotes: [
      {
        id: 'note-3-1',
        prefixText: '1. The prayer of a righteous person is ',
        blankAnswer: 'powerful',
        suffixText: ' and effective (James 5:16).'
      }
    ]
  },
  {
    id: 'srm-4',
    title: 'Discovering Purpose in Every Season',
    series: 'Next Generation Faith',
    speaker: 'Pastor Sarah Mitchell',
    speakerRole: 'Associate Pastor / Youth Ministry',
    date: 'Sunday, 29 November 2026',
    scripture: '1 Timothy 4:12 & Jeremiah 29:11',
    topic: 'Youth, Calling & Bold Witness',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    thumbnail: '/images/youth-fellowship.jpg',
    summary:
      'God calls believers of every age to make a difference and share the hope of Jesus right where they are.',
    fullDescription:
      'An encouraging message for young people, parents, and elders alike on walking boldly in your God-given calling and shining Christ’s light across schools, homes, and workplaces.',
    isFeatured: false,
    fillInTheBlankNotes: [
      {
        id: 'note-4-1',
        prefixText: '1. Set an example for believers in speech, conduct, love, faith, and ',
        blankAnswer: 'purity',
        suffixText: ' (1 Timothy 4:12).'
      }
    ]
  }
];

export const initialEvents: ChurchEvent[] = [
  {
    id: 'evt-1',
    title: 'Community Outreach Day',
    category: 'Outreach',
    date: 'Saturday, 05 July',
    day: '05',
    month: 'JUL',
    year: '2026',
    time: '10:00 AM - 2:00 PM',
    location: 'Church Grounds & Community',
    summary: 'Join us as we serve our local community with food distribution and fellowship.',
    fullDetails:
      "Join us as we serve our local community with food distribution, clothing drive, and fellowship. We'll be providing meals to families in need and offering prayer and support to anyone who needs it.",
    speakerOrLeader: 'Susan Mthembu & Outreach Ministry',
    capacity: 200,
    rsvpCount: 68,
    image: '/images/health-outreach.jpg',
    isFeatured: true
  },
  {
    id: 'evt-2',
    title: 'Youth Group Fellowship Evening',
    category: 'Youth',
    date: 'Saturday, 12 July',
    day: '12',
    month: 'JUL',
    year: '2026',
    time: '6:00 PM - 8:00 PM',
    location: 'Youth Hall',
    summary: 'An evening of games, worship, and connection for our young people.',
    fullDetails:
      "An evening of games, worship, and connection for our young people ages 13-18. We'll have refreshments, fellowship time, and a special message about living boldly for Christ.",
    speakerOrLeader: 'Pastor Sarah Mitchell',
    capacity: 120,
    rsvpCount: 45,
    image: '/images/youth-fellowship.jpg',
    isFeatured: false
  },
  {
    id: 'evt-3',
    title: 'Prayer & Worship Night',
    category: 'Prayer & Intercession',
    date: 'Saturday, 19 July',
    day: '19',
    month: 'JUL',
    year: '2026',
    time: '7:00 PM - 9:00 PM',
    location: 'Main Sanctuary',
    summary: 'A special evening dedicated to prayer, worship, and spiritual renewal.',
    fullDetails:
      "A special evening dedicated to prayer, worship, and spiritual renewal. Come seeking God's presence and join us as we pray for our church, community, and world.",
    speakerOrLeader: 'Prophet Mfundo Masuku & Worship Team',
    capacity: 300,
    rsvpCount: 112,
    image: '/images/worship-service.jpg',
    isFeatured: true
  },
  {
    id: 'evt-4',
    title: 'Family Fun Day',
    category: 'Family',
    date: 'Saturday, 26 July',
    day: '26',
    month: 'JUL',
    year: '2026',
    time: '2:00 PM - 6:00 PM',
    location: 'Church Grounds',
    summary: 'Bring the whole family for an afternoon of games, food, and fellowship.',
    fullDetails:
      "Bring the whole family for an afternoon of games, food, and fellowship. We'll have activities for all ages, including face painting, children's games, and a shared braai dinner.",
    speakerOrLeader: 'Pastor David Thompson & Hospitality Team',
    capacity: 250,
    rsvpCount: 84,
    image: '/images/family-fun-soccer.jpg',
    isFeatured: false
  }
];

export const initialStaff: StaffMember[] = [
  {
    id: 'stf-1',
    name: 'Prophet Mfundo Masuku',
    role: 'Prophet & Senior Pastor',
    department: 'Pastoral',
    image: '/images/tacsa-logo.png',
    email: 'pastor@hendrinachurch.org',
    phone: '(+27) 79 222 5255',
    officeHours: 'Monday–Thursday, 9:00 AM - 3:00 PM',
    summary:
      'Prophet Mfundo Masuku faithfully serves as the Senior Pastor of Hendrina Alliance Church with a powerful calling to ministry and a heart for the people of Hendrina.',
    about:
      "Prophet Mfundo Masuku faithfully serves as the Senior Pastor of Hendrina Alliance Church. With a powerful calling to ministry and a heart for the people of Hendrina, he leads with wisdom, compassion, and a commitment to biblical truth. His prophetic gifting and pastoral care have helped shape our church into a thriving community of faith.\n\nUnder his leadership, our church has grown spiritually and numerically, reaching families throughout KwaZamokuhle and surrounding areas. Prophet Masuku's vision is to see lives transformed by the power of God's Word and to build a church that impacts the community with the love of Christ.",
    favoriteScripture:
      'Jeremiah 29:11 — "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future."',
    yearsOfService: 10,
    isSeniorPastor: true
  },
  {
    id: 'stf-2',
    name: 'Pastor Sarah Mitchell',
    role: 'Associate Pastor / Youth Ministry',
    department: 'Youth',
    image: '/images/youth-fellowship.jpg',
    email: 'sarah@hendrinachurch.org',
    phone: '(013) 205-1234',
    summary:
      'Pastor Sarah joined our team in 2018 and leads our youth ministry and young adult programs.',
    about:
      'Pastor Sarah joined our team in 2018 and leads our youth ministry and young adult programs. She has a heart for reaching the next generation and helping young people discover their purpose in Christ.',
    favoriteScripture:
      '1 Timothy 4:12 — "Don’t let anyone look down on you because you are young, but set an example for the believers."',
    yearsOfService: 8
  },
  {
    id: 'stf-3',
    name: 'Pastor David Thompson',
    role: "Children's Pastor",
    department: 'Kids',
    image: '/images/kids-ministry.jpg',
    email: 'children@hendrinachurch.org',
    phone: '(013) 205-1234',
    summary:
      "Pastor David oversees all children's ministries from nursery through elementary age.",
    about:
      "Pastor David oversees all children's ministries from nursery through elementary age. His creative approach to teaching and genuine love for kids makes him a favorite among our church families.",
    favoriteScripture:
      'Proverbs 22:6 — "Start children off on the way they should go, and even when they are old they will not turn from it."',
    yearsOfService: 6
  },
  {
    id: 'stf-4',
    name: 'Pastor Grace Williams',
    role: "Women's Ministry / Counseling",
    department: 'Women',
    image: '/images/community-fellowship.jpg',
    email: 'women@hendrinachurch.org',
    phone: '(013) 205-1234',
    summary:
      "Pastor Grace leads our women's ministry and provides biblical counseling services.",
    about:
      "Pastor Grace leads our women's ministry and provides biblical counseling services. She has a gift for encouragement and helps women grow in their faith through various programs and Bible studies.",
    favoriteScripture:
      'Proverbs 31:25 — "She is clothed with strength and dignity; she can laugh at the days to come."',
    yearsOfService: 7
  }
];

export const initialElders: Elder[] = [
  {
    id: 'eld-1',
    name: 'Michael Roberts',
    title: 'Chairman of Elders',
    bio: 'Michael has been serving as an elder for 8 years and brings wisdom from his experience in business and ministry.'
  },
  {
    id: 'eld-2',
    name: 'Robert van der Merwe',
    title: 'Elder',
    bio: 'Robert oversees our missions and outreach programs, with a heart for evangelism and community service.'
  },
  {
    id: 'eld-3',
    name: 'James Nkomo',
    title: 'Elder',
    bio: 'James provides leadership in our discipleship and small group ministries, helping people grow in their faith.'
  },
  {
    id: 'eld-4',
    name: 'Peter Botha',
    title: 'Elder',
    bio: "Peter serves as our treasurer and oversees the church's financial stewardship and administrative matters."
  }
];

export const initialMinistryLeaders: MinistryLeaderItem[] = [
  {
    id: 'ml-1',
    ministry: 'Worship Ministry',
    leader: 'Mark & Lisa Van Zyl',
    description:
      'Our worship team leads us in meaningful worship through contemporary and traditional music, creating an atmosphere where hearts can connect with God.',
    iconName: 'Music'
  },
  {
    id: 'ml-2',
    ministry: 'Outreach Ministry',
    leader: 'Susan Mthembu',
    description:
      "Our outreach team coordinates community service projects, food distribution, and evangelistic efforts to reach our neighbors with God's love.",
    iconName: 'Users'
  },
  {
    id: 'ml-3',
    ministry: 'Small Groups',
    leader: 'Tom & Nancy Clarke',
    description:
      'Our small group coordinators help facilitate home-based Bible studies and fellowship groups throughout the community.',
    iconName: 'Layers'
  },
  {
    id: 'ml-4',
    ministry: 'Hospitality',
    leader: 'Marie Steyn',
    description:
      'Our hospitality team ensures visitors feel welcome and coordinates fellowship meals, coffee services, and special event catering.',
    iconName: 'Heart'
  },
  {
    id: 'ml-5',
    ministry: 'Prayer Ministry',
    leader: 'Elizabeth Dlamini',
    description:
      'Our prayer warriors coordinate prayer chains, organize prayer meetings, and provide support through intercessory prayer.',
    iconName: 'Sparkles'
  },
  {
    id: 'ml-6',
    ministry: "Men's Ministry",
    leader: 'Paul Johnson',
    description:
      "Our men's ministry provides opportunities for fellowship, accountability, and service through monthly breakfasts and special events.",
    iconName: 'Handshake'
  }
];

export const initialRegularPrograms: RegularProgram[] = [
  {
    id: 'rp-1',
    title: "Women's Bible Study",
    schedule: 'Tuesdays, 10:00 AM',
    description:
      "Join us every Tuesday morning for an in-depth study of God's Word, prayer, and fellowship with other women in our church family.",
    location: 'Fellowship Hall',
    extra: 'Childcare: Available'
  },
  {
    id: 'rp-2',
    title: "Men's Breakfast",
    schedule: 'First Saturday, 8:00 AM',
    description:
      'Men of all ages gather monthly for breakfast, fellowship, and encouragement as we grow together in our faith journey.',
    location: 'Fellowship Hall',
    extra: 'Cost: Free'
  },
  {
    id: 'rp-3',
    title: 'Senior Saints',
    schedule: 'Thursdays, 2:00 PM',
    description:
      'A special ministry for our senior members featuring Bible study, fellowship, and occasional outings and activities.',
    location: "Senior's Room",
    extra: 'Ages: 60+'
  },
  {
    id: 'rp-4',
    title: "Children's Club",
    schedule: 'Fridays, 3:30 PM',
    description:
      'After-school program for children with games, snacks, Bible stories, and crafts in a safe and fun environment.',
    location: "Children's Wing",
    extra: 'Ages: 5-12'
  },
  {
    id: 'rp-5',
    title: 'Small Groups',
    schedule: 'Various Times',
    description:
      'Home-based Bible studies and fellowship groups meeting throughout the week in various neighborhoods.',
    location: 'Various Homes',
    extra: 'Contact: Church Office'
  },
  {
    id: 'rp-6',
    title: 'Choir Practice',
    schedule: 'Thursdays, 7:00 PM',
    description:
      'Join our church choir and use your musical gifts to lead worship and bless our congregation with beautiful music.',
    location: 'Music Room',
    extra: 'Experience: All Levels Welcome'
  }
];

export const initialAnnualEvents: AnnualEvent[] = [
  {
    id: 'ae-1',
    title: 'Church Picnic',
    description:
      'Our annual church-wide picnic brings our entire community together for food, games, and fellowship in a beautiful outdoor setting.',
    timing: 'Usually held in August',
    imageSlot: 'Church Picnic',
    fallbackImage: '/images/family-fun-sack-race.jpg'
  },
  {
    id: 'ae-2',
    title: 'Christmas Celebration',
    description:
      "Special Christmas services including our children's Christmas program, candlelight service, and Christmas Eve celebration.",
    timing: 'December',
    imageSlot: 'Special Celebration',
    fallbackImage: '/images/ladies-celebration.jpg'
  },
  {
    id: 'ae-3',
    title: 'Easter Services',
    description:
      'Celebrate the resurrection of Jesus Christ with special Easter services, including a sunrise service and Easter breakfast.',
    timing: 'March / April',
    imageSlot: 'Hero Background',
    fallbackImage: '/images/hero-worship.jpg'
  },
  {
    id: 'ae-4',
    title: 'Vacation Bible School',
    description:
      'A week-long program for children featuring Bible stories, crafts, games, and music in a fun and engaging environment.',
    timing: 'June / July',
    imageSlot: 'Kids Ministry',
    fallbackImage: '/images/kids-ministry.jpg'
  }
];

export const initialValues: ChurchValue[] = [
  {
    id: 'val-1',
    title: 'Love',
    subtitle: 'Heart of Everything We Do',
    description:
      'We believe love is at the heart of everything we do. We love God, love people, and show His love through our actions and service.',
    iconName: 'Heart'
  },
  {
    id: 'val-2',
    title: 'Truth',
    subtitle: "Grounded in God's Word",
    description:
      "We are committed to the truth of God's Word and living authentic lives that reflect our faith and values in all circumstances.",
    iconName: 'CheckCircle2'
  },
  {
    id: 'val-3',
    title: 'Grace',
    subtitle: 'Welcoming All People',
    description:
      'We extend grace to others as God has extended grace to us, creating a welcoming environment for all people regardless of their background.',
    iconName: 'Sparkles'
  },
  {
    id: 'val-4',
    title: 'Community',
    subtitle: 'Belonging Together',
    description:
      'We believe in the power of community and strive to build meaningful relationships that encourage spiritual growth and mutual support.',
    iconName: 'Users'
  },
  {
    id: 'val-5',
    title: 'Service',
    subtitle: 'Serving Like Christ',
    description:
      'We are called to serve others as Christ served us, reaching out to our community and the world with compassion and practical help.',
    iconName: 'HeartHandshake'
  },
  {
    id: 'val-6',
    title: 'Growth',
    subtitle: 'Discipleship & Calling',
    description:
      'We encourage spiritual growth and discipleship, helping each person discover and develop their God-given gifts and calling.',
    iconName: 'Layers'
  }
];

export const initialBeliefs: ChurchBelief[] = [
  {
    id: 'bel-1',
    title: 'The Bible',
    summary:
      'We believe the Bible is the inspired Word of God, our final authority for faith and life, and the guide for all we do.',
    scriptureReferences: ['2 Timothy 3:16-17', '2 Peter 1:20-21', 'Psalm 119:105'],
    fullExplanation:
      'We believe the Bible is the inspired Word of God, our final authority for faith and life, and the guide for all we do. Both Old and New Testaments faithfully reveal God’s character, grace, and redemptive plan.'
  },
  {
    id: 'bel-2',
    title: 'The Trinity',
    summary:
      'We believe in one God who exists in three persons: Father, Son, and Holy Spirit, each fully God yet one in essence.',
    scriptureReferences: ['Deuteronomy 6:4', 'Matthew 28:19', '2 Corinthians 13:14'],
    fullExplanation:
      'God is eternally perfect, Creator and Sustainer of all things, existing in three co-equal persons: God the Father, God the Son, and God the Holy Spirit.'
  },
  {
    id: 'bel-3',
    title: 'Salvation',
    summary:
      'We believe salvation comes through faith in Jesus Christ alone, by grace alone, and not by our own works or merit.',
    scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:1-2', 'John 3:16'],
    fullExplanation:
      'Through repentance and faith in the finished work of Jesus Christ on the cross, anyone can receive forgiveness of sins and new life by the Spirit.'
  },
  {
    id: 'bel-4',
    title: 'Jesus Christ',
    summary:
      'We believe Jesus is fully God and fully man, who died for our sins and rose again, offering eternal life to all who believe.',
    scriptureReferences: ['John 1:1-14', 'Colossians 1:15-20', '1 Thessalonians 4:16-17'],
    fullExplanation:
      'Jesus Christ is our Savior, Sanctifier, Healer, and Coming King — living, risen, and actively transforming lives today.'
  },
  {
    id: 'bel-5',
    title: 'The Church',
    summary:
      'We believe the church is the body of Christ, called to worship, fellowship, discipleship, and service in His name.',
    scriptureReferences: ['Matthew 28:18-20', 'Acts 2:42-47', 'Ephesians 1:22-23'],
    fullExplanation:
      'The church gathers to exalt God, build up believers in love, and carry the hope of the gospel to Hendrina, South Africa, and the nations.'
  },
  {
    id: 'bel-6',
    title: 'Eternal Life',
    summary:
      'We believe in the promise of eternal life with God for all who trust in Jesus Christ as their Lord and Savior.',
    scriptureReferences: ['John 14:1-3', 'Revelation 21:1-4', '1 Corinthians 15:51-57'],
    fullExplanation:
      'Our hope reaches beyond this life to the promised return of Jesus and eternal fellowship with God in a restored heaven and earth.'
  }
];

export const initialMinistries: Ministry[] = [
  {
    id: 'min-1',
    name: 'Nursery (0-3 years)',
    tagline: 'Safe, Loving Care for Little Ones',
    meetingTime: 'Sundays at 9:00 AM & 11:00 AM',
    leader: 'Pastor David Thompson',
    description:
      'Safe, loving care for your little ones with trained volunteers during all services.',
    image: '/images/kids-ministry.jpg',
    category: 'Children'
  },
  {
    id: 'min-2',
    name: "Children's Church (4-12 years)",
    tagline: 'Fun, Faith-Building Bible Lessons',
    meetingTime: 'Sundays at 9:00 AM & 11:00 AM',
    leader: 'Pastor David Thompson',
    description:
      'Age-appropriate Bible lessons, songs, and activities that make learning about God fun.',
    image: '/images/kids-ministry.jpg',
    category: 'Children'
  },
  {
    id: 'min-3',
    name: 'Youth Group (13-18 years)',
    tagline: 'Growing in Faith & Lasting Friendships',
    meetingTime: 'Fridays & Special Evenings, 6:00 PM',
    leader: 'Pastor Sarah Mitchell',
    description:
      'Engaging programs that help teens grow in faith while building lasting friendships.',
    image: '/images/youth-fellowship.jpg',
    category: 'NextGen'
  },
  {
    id: 'min-4',
    name: "Women's Ministry & Counseling",
    tagline: 'Encouragement, Prayer & Biblical Wisdom',
    meetingTime: 'Tuesdays at 10:00 AM',
    leader: 'Pastor Grace Williams',
    description:
      "Bible studies, mutual encouragement, and biblical counseling to help women thrive in faith.",
    image: '/images/community-fellowship.jpg',
    category: 'Adults'
  },
  {
    id: 'min-5',
    name: 'Worship Ministry',
    tagline: 'Contemporary & Traditional Praise',
    meetingTime: 'Thursdays at 7:00 PM (Rehearsal)',
    leader: 'Mark & Lisa Van Zyl',
    description:
      'Leading meaningful worship through music and creating an atmosphere where hearts connect with God.',
    image: '/images/worship-service.jpg',
    category: 'Creative'
  },
  {
    id: 'min-6',
    name: 'Outreach Ministry',
    tagline: 'Serving Our Neighbors with Compassion',
    meetingTime: 'Monthly Community Drives',
    leader: 'Susan Mthembu',
    description:
      "Coordinating food distribution, community service, and evangelism across KwaZamokuhle and Hendrina.",
    image: '/images/prayer-hands.jpg',
    category: 'Outreach'
  }
];

export const initialPrayerRequests: PrayerRequest[] = [
  {
    id: 'pr-1',
    requesterName: 'Thandeka M.',
    email: 'thandeka@example.com',
    phone: '072 555 1289',
    requestText:
      'Please pray for my mother who is undergoing surgery this week. Pray for complete healing and peace for our family.',
    category: 'Health & Healing',
    isConfidential: false,
    status: 'praying',
    submittedAt: '2026-12-23 14:15',
    pastorNotes: 'Prayer team alerted and praying daily.'
  },
  {
    id: 'pr-2',
    requesterName: 'Anonymous Brother',
    requestText:
      'Please stand with me in prayer for an open door in employment here in Hendrina and strength for my family.',
    category: 'Financial & Jobs',
    isConfidential: true,
    status: 'new',
    submittedAt: '2026-12-24 08:30',
    pastorNotes: 'Confidential request received by pastoral team.'
  },
  {
    id: 'pr-3',
    requesterName: 'Bongani & Zanele Sibeko',
    email: 'sibeko.family@example.com',
    requestText:
      'Giving praise to God! Our daughter was accepted into university. Thank you church family for praying with us!',
    category: 'Praise & Thanksgiving',
    isConfidential: false,
    status: 'answered',
    submittedAt: '2026-12-21 19:40',
    pastorNotes: 'Shared in Sunday morning service praise report!'
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-12-25 10:00',
    userId: 'usr-1',
    userName: 'Prophet Mfundo Masuku',
    userRole: 'super_admin',
    action: 'BRAND_MIGRATION',
    details: 'Adapted website design to match official Hendrina Alliance Church / TACSA brand identity.'
  },
  {
    id: 'log-2',
    timestamp: '2026-12-25 10:15',
    userId: 'usr-3',
    userName: 'Mark Van Zyl',
    userRole: 'media_manager',
    action: 'UPLOAD_IMAGE',
    details: 'Imported official TACSA logo, Vision Poster, and photographic sanctuary gallery.'
  },
  {
    id: 'log-3',
    timestamp: '2026-12-25 10:30',
    userId: 'usr-2',
    userName: 'Pastor Sarah Mitchell',
    userRole: 'pastor_editor',
    action: 'UPDATE_EVENTS',
    details: 'Synced upcoming events, regular weekly programs, and annual gatherings.'
  }
];
