
export interface Project {
  title: string;
  subtitle: string;
  description: string;
  isAwardWinner: boolean;
  demo: {
    image: string;
    details: string;
    features: string[];
    techStack: string[];
  }
}

export interface Achievement {
  icon: React.ReactNode;
  text: string;
}
