// Theme System Types
export interface Theme {
  name: 'light' | 'dark';
  colors: {
    primary: ColorPalette;
    secondary: ColorPalette;
    accent: AccentColors;
    glass: GlassColors;
    text: TextColors;
  };
}

export interface ColorPalette {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
}

export interface AccentColors {
  cyber: string;
  hot: string;
  solar: string;
  acid: string;
}

export interface GlassColors {
  light: string;
  dark: string;
  border: string;
}

export interface TextColors {
  primary: string;
  secondary: string;
}

// Component Props Types
export interface BaseComponentProps {
  class?: string;
  children?: any;
}

export interface LiquidButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
}

export interface LiquidCardProps extends BaseComponentProps {
  hover?: boolean;
  glow?: boolean;
}

export interface GlassContainerProps extends BaseComponentProps {
  blur?: 'sm' | 'md' | 'lg' | 'xl';
  opacity?: number;
}

export interface NeonTextProps extends BaseComponentProps {
  color?: 'primary' | 'secondary' | 'cyber' | 'hot' | 'solar' | 'acid';
  glow?: boolean;
}

// Portfolio Content Types
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: ProjectCategory;
}

export type ProjectCategory = 
  | 'web-app' 
  | 'mobile-app' 
  | 'api' 
  | 'data-science' 
  | 'data-analysis' 
  | 'personal';

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface Skill {
  name: string;
  level: number; // 1-100
  category: SkillCategory;
}

export type SkillCategory = 
  | 'frontend' 
  | 'backend' 
  | 'mobile' 
  | 'devops' 
  | 'data' 
  | 'design';

// API Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}