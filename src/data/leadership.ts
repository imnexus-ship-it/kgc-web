import type { Leader } from "@/types";

/**
 * Leadership roster. The Founder and General Overseer's record below is
 * fully verified. All other entries remain structural placeholders —
 * replace names, photos and bios once supplied by the church.
 */
export const leadership: Leader[] = [
  {
    slug: "bishop-elect-dr-seth-nana-opoku",
    name: "Bishop-Elect Dr. Seth Nana Opoku",
    title: "Bishop-Elect",
    position: "Founder and General Overseer",
    photo: "/images/leadership/bishop-elect-seth-nana-opoku.jpg",
    imageAlt:
      "Bishop-Elect Dr. Seth Nana Opoku, Founder and General Overseer of Kingdom Grace Chapel",
    featured: true,
    shortBio:
      "Bishop-Elect Dr. Seth Nana Opoku is the Founder and General Overseer of Kingdom Grace Chapel. With 39 years of ministry experience, he carries an apostolic and prophetic mandate focused on transforming lives, raising leaders and taking the Gospel of Grace to the world. He is also an international speaker, life coach, counsellor and President of the Accra–Ga South Pastors Network.",
    bio: `Bishop-Elect Dr. Seth Nana Opoku is the Founder and General Overseer of Kingdom Grace Chapel, a ministry committed to taking the message of God's grace to the world. With 39 years of dedicated ministry experience, he has faithfully served the Body of Christ through preaching, teaching, pastoral leadership, counselling and apostolic ministry.

Under his visionary leadership, Kingdom Grace Chapel was established more than 34 years ago and has grown into a thriving ministry with branches in different communities. His leadership continues to raise believers, develop ministers and equip people to become responsible citizens and transformational ambassadors through the Gospel of Grace.

Bishop-Elect Dr. Seth Nana Opoku carries a strong apostolic and prophetic mantle. His ministry is marked by biblical teaching, spiritual insight, leadership development, discipleship and the transformation of lives through the grace and power of God. As an international speaker, he has ministered and participated in Christian engagements across several countries, including the United States of America, Canada, the United Kingdom, South Africa, Nigeria and Tanzania.

Beyond the pulpit, he is a respected life coach and counsellor, offering spiritual and practical guidance to individuals, families, leaders and ministers. His passion is to help people discover their God-given potential, grow spiritually and fulfil their purpose.

He also serves as the President of the Accra–Ga South Pastors Network, where he contributes to ministerial fellowship, pastoral unity, leadership development and the advancement of God's Kingdom.

Bishop-Elect Dr. Seth Nana Opoku studied Human Resource Management at the University of Ghana Business School. His educational and ministry experience have strengthened his approach to leadership, organisational development and the nurturing of people.

His life and ministry are deeply anchored in 2 Peter 3:18, which encourages believers to grow in the grace and knowledge of Jesus Christ. This scripture reflects his personal conviction and the central message of his ministry.

He is married to Mrs. Rachael Opoku, and they are blessed with four children. Together, they have remained committed to family, ministry and service to God.

Through his apostolic leadership, prophetic ministry and unwavering commitment to the Gospel, Bishop-Elect Dr. Seth Nana Opoku continues to inspire lives, raise leaders and advance the mandate of Kingdom Grace Chapel: Taking the Grace to the World.`,
    isPlaceholderBio: false,
    yearsInMinistry: 39,
    ministryFocus: "Apostolic Ministry",
    education: "Human Resource Management, University of Ghana Business School",
    favouriteScripture: "2 Peter 3:18",
    spouse: "Mrs. Rachael Opoku",
    numberOfChildren: 4,
    otherRoles: [
      "International Speaker",
      "Life Coach",
      "Counsellor",
      "President, Accra–Ga South Pastors Network",
    ],
    ministryCountries: [
      "United States of America",
      "Canada",
      "United Kingdom",
      "South Africa",
      "Nigeria",
      "Tanzania",
    ],
    social: [
      {
        platform: "facebook",
        url: "https://web.facebook.com/R.S.OPrinciples/",
        label: "Visit Bishop-Elect Dr. Seth Nana Opoku on Facebook",
      },
    ],
  },
  {
    slug: "assistant-leader-1",
    name: "[Placeholder Name]",
    position: "Assistant Leader",
    photo: "/images/leadership/leader-1.svg",
    bio: "[Placeholder biography — awaiting verified details.]",
    isPlaceholderBio: true,
  },
  {
    slug: "senior-pastor-1",
    name: "[Placeholder Name]",
    position: "Senior Pastor",
    photo: "/images/leadership/leader-2.svg",
    bio: "[Placeholder biography — awaiting verified details.]",
    isPlaceholderBio: true,
  },
  {
    slug: "branch-pastor-1",
    name: "[Placeholder Name]",
    position: "Branch Pastor",
    photo: "/images/leadership/leader-3.svg",
    bio: "[Placeholder biography — awaiting verified details.]",
    isPlaceholderBio: true,
    branchSlug: "weija-headquarters",
  },
  {
    slug: "ministry-leader-1",
    name: "[Placeholder Name]",
    position: "Ministry Leader",
    photo: "/images/leadership/leader-4.svg",
    bio: "[Placeholder biography — awaiting verified details.]",
    isPlaceholderBio: true,
    ministrySlug: "music-ministry",
  },
  {
    slug: "admin-leader-1",
    name: "[Placeholder Name]",
    position: "Administrative Leader",
    photo: "/images/leadership/leader-5.svg",
    bio: "[Placeholder biography — awaiting verified details.]",
    isPlaceholderBio: true,
  },
];

/** The featured senior leader — used on the leadership page and homepage. */
export const generalOverseer =
  leadership.find((l) => l.featured) ?? leadership[0];
