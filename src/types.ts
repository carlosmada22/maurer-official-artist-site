export interface NavItem {
  label: string;
  href: string;
}

export interface Gig {
  id: string;
  date: string;
  venue: string;
  city: string;
  country: string;
  ticketLink?: string;
}

export interface Release {
  id: string;
  title: string;
  label: string;
  year: string;
  image: string;
  link: string;
}

export interface CollectiveMember {
  name: string;
  role: string;
  description: string;
}
