import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Home, Search, GitCompare, User, Building2, ListPlus, Settings } from 'lucide-react';
import { LoginPage } from './pages/LoginPage';

interface HeaderProps {
  onNavigate: (page: 'home' | 'room-detail' | 'faq' | 'explore' | 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => void;
  comparisonCount?: number;
  currentPage?: string;
}

export function Header({ onNavigate, comparisonCount = 0, currentPage = 'home' }: HeaderProps) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Home className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg text-primary">PG Finder</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('home')}
              className={`relative ${
                currentPage === 'home' 
                  ? 'text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:content-[""]' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('explore')}
              className={`relative ${
                currentPage === 'explore' || currentPage === 'explore-areas' || currentPage === 'explore-properties'
                  ? 'text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:content-[""]' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Search className="h-4 w-4 mr-2" />
              Find PG
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="text-muted-foreground hover:text-foreground"
            >
              <ListPlus className="h-4 w-4 mr-2" />
              List PG
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onNavigate('faq')}
              className={`relative ${
                currentPage === 'faq' 
                  ? 'text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:content-[""]' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Settings className="h-4 w-4 mr-2" />
              Services
            </Button>
          </nav>

          <div className="flex items-center gap-2">
            
            <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  <User className="h-4 w-4 mr-2 md:mr-0 md:hidden" />
                  <span className="hidden md:inline">Sign up</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Welcome to PG Finder</DialogTitle>
                  <DialogDescription>
                    Sign in to your account or create a new one to access personalized features
                  </DialogDescription>
                </DialogHeader>
                <LoginPage onClose={() => setIsLoginOpen(false)} />
              </DialogContent>
            </Dialog>

            {/* Mobile menu button */}
            <Button 
              variant="ghost" 
              size="sm"
              className="md:hidden"
              onClick={() => onNavigate('explore')}
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}