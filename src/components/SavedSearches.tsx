import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Trash2, Search, Plus, Calendar } from 'lucide-react';
import type { SavedSearch } from '../App';

interface SavedSearchesProps {
  savedSearches: SavedSearch[];
  onDeleteSavedSearch: (searchId: string) => void;
  onSaveSearch: (name: string, filters: SavedSearch['filters']) => void;
  currentFilters: SavedSearch['filters'];
  onLoadSearch: (filters: SavedSearch['filters']) => void;
}

export function SavedSearches({
  savedSearches,
  onDeleteSavedSearch,
  onSaveSearch,
  currentFilters,
  onLoadSearch
}: SavedSearchesProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchName, setSearchName] = useState('');

  const handleSaveCurrentSearch = () => {
    if (searchName.trim()) {
      onSaveSearch(searchName.trim(), currentFilters);
      setSearchName('');
      setIsDialogOpen(false);
    }
  };

  const hasActiveFilters = () => {
    return currentFilters.searchQuery !== '' ||
           currentFilters.roomType !== 'all' ||
           currentFilters.gender !== 'all' ||
           currentFilters.availability !== 'all' ||
           currentFilters.priceRange.min !== '' ||
           currentFilters.priceRange.max !== '';
  };

  const getSearchDescription = (filters: SavedSearch['filters']) => {
    const parts = [];
    if (filters.searchQuery) parts.push(`"${filters.searchQuery}"`);
    if (filters.roomType !== 'all') parts.push(filters.roomType);
    if (filters.gender !== 'all') parts.push(filters.gender);
    if (filters.availability !== 'all') parts.push(filters.availability);
    if (filters.priceRange.min || filters.priceRange.max) {
      const min = filters.priceRange.min || '0';
      const max = filters.priceRange.max || '∞';
      parts.push(`₹${min}-${max}`);
    }
    return parts.length > 0 ? parts.join(', ') : 'All properties';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg">Saved Searches</CardTitle>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              size="sm" 
              variant="outline"
              disabled={!hasActiveFilters()}
            >
              <Plus className="h-4 w-4 mr-2" />
              Save Current
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Save Search</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <label className="block text-sm mb-2">Search Name</label>
                <Input
                  placeholder="e.g., Budget rooms in Koramangala"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSaveCurrentSearch()}
                />
              </div>
              <div>
                <label className="block text-sm mb-2">Current Filters</label>
                <div className="text-sm text-muted-foreground p-2 bg-muted rounded">
                  {getSearchDescription(currentFilters)}
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveCurrentSearch} disabled={!searchName.trim()}>
                  Save Search
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="space-y-3">
        {savedSearches.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Search className="h-8 w-8 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No saved searches yet</p>
            <p className="text-xs mt-1">Apply filters and save your search for quick access</p>
          </div>
        ) : (
          savedSearches.map((search) => (
            <Card key={search.id} className="border-border/50">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{search.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1 truncate">
                      {getSearchDescription(search.filters)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(search.createdAt).toLocaleDateString()}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onLoadSearch(search.filters)}
                    >
                      Load
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onDeleteSavedSearch(search.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </CardContent>
    </Card>
  );
}