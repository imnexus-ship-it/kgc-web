import type { ChurchInfo } from "@/types";

/**
 * SINGLE SOURCE OF TRUTH for church-wide details.
 * Edit this file to update information across the entire site.
 *
 * Fields marked "placeholder" have NOT been verified and must be
 * confirmed with church leadership before the site goes live.
 * Everything else below has been verified by the church.
 */
export const churchInfo: ChurchInfo = {
  name: "Kingdom Grace Chapel",
  shortName: "KGC",
  tagline: "Experience God's Grace. Discover Your Purpose.",
  slogan: "Taking the Grace to the World",
  vision:
    "To develop the creative potential of the Church and prepare them to become responsible citizens and transformational ambassadors through the Gospel of Grace.",
  mission: [
    {
      title: "Winning Souls",
      description: "Winning souls for the Kingdom of God.",
    },
    {
      title: "Transforming Lives",
      description: "Transforming lives through the ministry of His Grace.",
    },
    {
      title: "Experiencing His Presence",
      description:
        "Experiencing His presence and the power of the Holy Spirit.",
    },
    {
      title: "Grace as Our Solution",
      description: "Making the Grace of Jesus our solution.",
    },
  ],
  logo: "/images/kingdom-grace-chapel-logo.png",
  country: "Ghana",
  generalOverseer: {
    name: "Bishop-Elect Dr. Seth Nana Opoku",
    title: "Founder and General Overseer",
    photo: "/images/leadership/bishop-elect-seth-nana-opoku.jpg",
    introMessage:
      "Grace and peace to you in the name of our Lord and Saviour, Jesus Christ.\n\n" +
      "It is my great joy to welcome you to the official website of Kingdom Grace Chapel. Whether you are visiting us for the first time, searching for a place of worship, seeking spiritual encouragement, or already part of our church family, we are honoured to have you here.\n\n" +
      "Kingdom Grace Chapel exists to proclaim the Gospel of Grace, win souls for the Kingdom of God, transform lives through the ministry of Jesus Christ, and raise responsible citizens and transformational ambassadors. We believe that every person carries God-given potential and that, through faith, sound biblical teaching, prayer and the power of the Holy Spirit, lives can be renewed and destinies fulfilled.\n\n" +
      "For more than three decades, the Lord has faithfully guided this ministry. By His grace, we continue to serve communities, develop leaders, strengthen families and create opportunities for people to encounter God's presence. Our desire is not only to gather people for worship, but also to equip them to grow in grace, discover their purpose and make a meaningful impact in the world.\n\n" +
      "At Kingdom Grace Chapel, you will find a welcoming family committed to prayer, worship, discipleship, fellowship and service. We invite you to explore our sermons, learn about our branches and ministries, join one of our services, or reach out to us with a prayer request.\n\n" +
      "May this website become a source of encouragement, direction and spiritual growth to you. It is our prayer that, as you connect with this ministry, you will experience the transforming grace of God in every area of your life.\n\n" +
      "Once again, welcome to Kingdom Grace Chapel.\n\n" +
      "Taking the Grace to the World.",
  },
  headquarters: {
    name: "Kingdom Grace Chapel — Headquarters",
    address: "Weija Waterworks Intake, Accra, Ghana",
    isPlaceholderAddress: false,
  },
  branchCountApprox: 10,
  yearsSinceFounding: 34,
  contact: {
    phone: "+233 24 463 4135",
    phoneLink: "tel:+233244634135",
    email: "kingdomgracec@gmail.com",
    emailLink: "mailto:kingdomgracec@gmail.com",
    postalAddress: "P.O. Box MP 2957",
    // WhatsApp has not been verified as a distinct contact channel yet.
    whatsappPlaceholder: "+233 [Placeholder WhatsApp Number]",
  },
  social: [
    {
      platform: "facebook",
      url: "https://web.facebook.com/profile.php?id=100064793313937&sk=about",
      label: "Kingdom Grace Chapel on Facebook",
    },
    {
      platform: "instagram",
      url: "https://www.instagram.com/kingdomgracechapel/",
      label: "Kingdom Grace Chapel on Instagram (@kingdomgracechapel)",
    },
    {
      platform: "youtube",
      url: "https://www.youtube.com/@KGCHQ",
      label: "Kingdom Grace Chapel on YouTube (@KGCHQ)",
    },
    // TODO: Placeholder — the TikTok handle has NOT been verified. Confirm the
    // real account URL with church leadership before the site goes live.
    {
      platform: "tiktok",
      url: "https://www.tiktok.com/@kingdomgracechapel",
      label: "Kingdom Grace Chapel on TikTok",
    },
  ],
  serviceTimes: [
    {
      id: "sunday-grace-touch",
      name: "Grace Touch Service",
      day: "Sunday",
      time: "8:00 AM – 11:30 AM",
      displayTime: "8:00 AM – 11:30 AM",
      startTime: "08:00",
      endTime: "11:30",
      sortOrder: 1,
      description: "Our main gathering of worship, the Word and community.",
    },
    {
      id: "monday-intercession",
      name: "Intercessory Prayers",
      day: "Monday",
      time: "6:00 PM – 7:00 PM",
      displayTime: "6:00 PM – 7:00 PM",
      startTime: "18:00",
      endTime: "19:00",
      sortOrder: 2,
      description: "A time of corporate intercession for the church and nation.",
    },
    {
      id: "tuesday-youth",
      name: "Youth Service",
      day: "Tuesday",
      time: "7:00 PM – 8:30 PM",
      displayTime: "7:00 PM – 8:30 PM",
      startTime: "19:00",
      endTime: "20:30",
      sortOrder: 3,
      description: "A dedicated service for young people to grow in faith together.",
    },
    {
      id: "friday-prayer-deliverance",
      name: "Prayer & Deliverance Service",
      day: "Friday",
      time: "7:00 PM – 9:00 PM",
      displayTime: "7:00 PM – 9:00 PM",
      startTime: "19:00",
      endTime: "21:00",
      sortOrder: 5,
      description: "A time of prayer, worship and deliverance ministry.",
    },
  ],
};

/** Instagram handle for display alongside the Instagram link/icon. */
export const instagramHandle = "@kingdomgracechapel";
