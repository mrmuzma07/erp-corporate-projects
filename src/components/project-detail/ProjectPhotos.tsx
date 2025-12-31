import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Download,
  ZoomIn,
  MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

interface Photo {
  id: string;
  url: string;
  title: string;
  description: string;
  date: string;
  category: string;
  location: string;
}

const photosData: Photo[] = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
    title: "Pekerjaan Galian Pondasi",
    description: "Progress galian pondasi area A1-A5",
    date: "15 Feb 2024",
    category: "Pondasi",
    location: "Area A1",
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800",
    title: "Pengecoran Lantai Dasar",
    description: "Proses pengecoran lantai dasar gedung utama",
    date: "20 Mar 2024",
    category: "Struktur",
    location: "Gedung Utama",
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800",
    title: "Pemasangan Kolom",
    description: "Instalasi kolom beton bertulang lantai 3",
    date: "10 Apr 2024",
    category: "Struktur",
    location: "Lantai 3",
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?w=800",
    title: "Fabrikasi Besi Tulangan",
    description: "Area fabrikasi besi untuk struktur lantai 4-6",
    date: "25 Apr 2024",
    category: "Material",
    location: "Workshop",
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800",
    title: "Aerial View Progress",
    description: "Dokumentasi drone progress keseluruhan site",
    date: "1 Mei 2024",
    category: "Drone",
    location: "Site Overview",
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
    title: "Rapat Koordinasi Lapangan",
    description: "Meeting koordinasi mingguan dengan kontraktor",
    date: "15 Mei 2024",
    category: "Meeting",
    location: "Site Office",
  },
  {
    id: "7",
    url: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800",
    title: "Pemasangan Bekisting",
    description: "Pemasangan bekisting untuk balok lantai 5",
    date: "20 Jun 2024",
    category: "Struktur",
    location: "Lantai 5",
  },
  {
    id: "8",
    url: "https://images.unsplash.com/photo-1504917595217-d4dc5ebb6122?w=800",
    title: "Inspeksi K3",
    description: "Pelaksanaan inspeksi K3 rutin bulanan",
    date: "30 Jun 2024",
    category: "K3",
    location: "All Area",
  },
];

interface ProjectPhotosProps {
  projectId: string;
}

export function ProjectPhotos({ projectId }: ProjectPhotosProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(photosData.map(p => p.category)))];
  
  const filteredPhotos = selectedCategory === "all" 
    ? photosData 
    : photosData.filter(p => p.category === selectedCategory);

  const currentIndex = selectedPhoto 
    ? filteredPhotos.findIndex(p => p.id === selectedPhoto.id) 
    : -1;

  const goToNext = () => {
    if (currentIndex < filteredPhotos.length - 1) {
      setSelectedPhoto(filteredPhotos[currentIndex + 1]);
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      setSelectedPhoto(filteredPhotos[currentIndex - 1]);
    }
  };

  return (
    <div className="rounded-xl border bg-card p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg">Dokumentasi Foto</h3>
        <div className="flex items-center gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "gradient-accent text-white" : ""}
            >
              {category === "all" ? "Semua" : category}
            </Button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer"
            onClick={() => setSelectedPhoto(photo)}
          >
            <img
              src={photo.url}
              alt={photo.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white text-sm font-medium truncate">{photo.title}</p>
                <p className="text-white/70 text-xs">{photo.date}</p>
              </div>
              <div className="absolute top-2 right-2">
                <ZoomIn className="h-5 w-5 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/95 border-none">
          <AnimatePresence mode="wait">
            {selectedPhoto && (
              <motion.div
                key={selectedPhoto.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                {/* Close button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
                  onClick={() => setSelectedPhoto(null)}
                >
                  <X className="h-5 w-5" />
                </Button>

                {/* Navigation buttons */}
                {currentIndex > 0 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
                    onClick={(e) => { e.stopPropagation(); goToPrev(); }}
                  >
                    <ChevronLeft className="h-8 w-8" />
                  </Button>
                )}
                {currentIndex < filteredPhotos.length - 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
                    onClick={(e) => { e.stopPropagation(); goToNext(); }}
                  >
                    <ChevronRight className="h-8 w-8" />
                  </Button>
                )}

                {/* Image */}
                <div className="relative aspect-video">
                  <img
                    src={selectedPhoto.url}
                    alt={selectedPhoto.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Photo Info */}
                <div className="p-6 bg-card">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg">{selectedPhoto.title}</h4>
                      <p className="text-muted-foreground mt-1">{selectedPhoto.description}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {selectedPhoto.date}
                        </div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          {selectedPhoto.location}
                        </div>
                        <Badge variant="outline">{selectedPhoto.category}</Badge>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </div>
  );
}
