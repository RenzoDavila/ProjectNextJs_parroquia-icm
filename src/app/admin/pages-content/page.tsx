'use client';

import { useState, useEffect, useRef } from 'react';
import { 
  Plus, Edit, Trash2, X, Save, Image as ImageIcon, 
  Layout, Grid, FileText, Eye, EyeOff, GripVertical,
  Clock, Calendar, Heart, Users, Book, Star, Info, Upload, Check,
  Church, Phone, Mail, Music, Home, MapPin, BookOpen, CalendarDays, Sliders
} from 'lucide-react';
import {
  DEFAULT_BACKGROUND_MUSIC_URL,
  DEFAULT_HOME_SLIDER_BACKGROUND_URL,
} from '@/lib/site-settings';

type HomeService = {
  id: number;
  title: string;
  description: string;
  icon: string;
  link_url: string;
  display_order: number;
  is_active: boolean;
};

type InterestPage = {
  id: number;
  title: string;
  description: string;
  image_url: string;
  link_url: string;
  display_order: number;
  is_active: boolean;
};

type PageHeader = {
  id?: number;
  page_slug: string;
  title: string;
  subtitle: string;
  image_url: string;
  is_active?: boolean;
  updated_at?: string;
};

type WelcomeSlide = {
  id: number;
  title: string;
  description: string;
  image_url: string | null;
  icon: string;
  link_url: string;
  link_text: string;
  display_order: number;
  is_active: boolean;
};

const ICONS = [
  { value: 'clock', label: 'Reloj', icon: Clock },
  { value: 'calendar', label: 'Calendario', icon: Calendar },
  { value: 'heart', label: 'Corazón', icon: Heart },
  { value: 'users', label: 'Usuarios', icon: Users },
  { value: 'book', label: 'Libro', icon: Book },
  { value: 'star', label: 'Estrella', icon: Star },
  { value: 'info', label: 'Info', icon: Info },
];

const SLIDER_ICONS = [
  { value: 'clock', label: 'Reloj', icon: Clock },
  { value: 'church', label: 'Iglesia', icon: Church },
  { value: 'phone', label: 'Teléfono', icon: Phone },
  { value: 'calendar', label: 'Calendario', icon: CalendarDays },
  { value: 'image', label: 'Imagen', icon: ImageIcon },
  { value: 'users', label: 'Comunidad', icon: Users },
  { value: 'heart', label: 'Corazón', icon: Heart },
  { value: 'book', label: 'Libro', icon: BookOpen },
  { value: 'info', label: 'Información', icon: Info },
  { value: 'mail', label: 'Correo', icon: Mail },
  { value: 'music', label: 'Música', icon: Music },
  { value: 'star', label: 'Estrella', icon: Star },
  { value: 'home', label: 'Inicio', icon: Home },
  { value: 'map', label: 'Ubicación', icon: MapPin },
];

const PAGE_LABELS: Record<string, string> = {
  servicios: 'Servicios Sacramentales',
  nosotros: 'Nosotros',
  horarios: 'Horarios',
  galeria: 'Galería',
  contacto: 'Contacto',
};

const emptyService: Omit<HomeService, 'id'> = {
  title: '',
  description: '',
  icon: 'info',
  link_url: '',
  display_order: 1,
  is_active: true,
};

const emptyPage: Omit<InterestPage, 'id'> = {
  title: '',
  description: '',
  image_url: '',
  link_url: '',
  display_order: 1,
  is_active: true,
};

const emptySlide: Omit<WelcomeSlide, 'id'> = {
  title: '',
  description: '',
  image_url: '',
  icon: 'info',
  link_url: '',
  link_text: 'Ver más',
  display_order: 1,
  is_active: true,
};

export default function PagesContentPage() {
  const [activeTab, setActiveTab] = useState<'services' | 'interest' | 'headers' | 'slider' | 'music'>('services');
  
  // Servicios
  const [services, setServices] = useState<HomeService[]>([]);
  const [isLoadingServices, setIsLoadingServices] = useState(true);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<HomeService | null>(null);
  const [serviceFormData, setServiceFormData] = useState(emptyService);
  
  // Páginas de interés
  const [interestPages, setInterestPages] = useState<InterestPage[]>([]);
  const [isLoadingPages, setIsLoadingPages] = useState(true);
  const [isPageModalOpen, setIsPageModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<InterestPage | null>(null);
  const [pageFormData, setPageFormData] = useState(emptyPage);

  // Headers de Páginas
  const [pageHeaders, setPageHeaders] = useState<PageHeader[]>([]);
  const [isLoadingHeaders, setIsLoadingHeaders] = useState(true);
  const [headerFormData, setHeaderFormData] = useState<Record<string, PageHeader>>({});
  const [savingHeaderSlug, setSavingHeaderSlug] = useState<string | null>(null);
  const [uploadingHeaderSlug, setUploadingHeaderSlug] = useState<string | null>(null);
  const [savedSuccessSlug, setSavedSuccessSlug] = useState<string | null>(null);
  const headerFileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // Slider de Inicio
  const [slides, setSlides] = useState<WelcomeSlide[]>([]);
  const [isLoadingSlides, setIsLoadingSlides] = useState(true);
  const [slidesError, setSlidesError] = useState<string | null>(null);
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<WelcomeSlide | null>(null);
  const [slideFormData, setSlideFormData] = useState(emptySlide);
  const [homeSliderBackground, setHomeSliderBackground] = useState(DEFAULT_HOME_SLIDER_BACKGROUND_URL);
  const [isUploadingHomeSliderBackground, setIsUploadingHomeSliderBackground] = useState(false);
  const [isSavingHomeSliderBackground, setIsSavingHomeSliderBackground] = useState(false);
  const [homeSliderBackgroundSaved, setHomeSliderBackgroundSaved] = useState(false);
  const [backgroundMusicUrl, setBackgroundMusicUrl] = useState(DEFAULT_BACKGROUND_MUSIC_URL);
  const [isSavingBackgroundMusic, setIsSavingBackgroundMusic] = useState(false);
  const [backgroundMusicMessage, setBackgroundMusicMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const homeSliderBackgroundInputRef = useRef<HTMLInputElement>(null);
  const slideImageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchServices();
    fetchInterestPages();
    fetchPageHeaders();
    fetchSlides();
    fetchHomeSliderBackground();
  }, []);

  const fetchHomeSliderBackground = async () => {
    try {
      const response = await fetch('/api/admin/settings');
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'No se pudo cargar la imagen de fondo');
      }
      setHomeSliderBackground(
        data.settings?.home_slider_background_url ?? DEFAULT_HOME_SLIDER_BACKGROUND_URL
      );
      setBackgroundMusicUrl(
        data.settings?.background_music_url ?? DEFAULT_BACKGROUND_MUSIC_URL
      );
    } catch (error) {
      console.error('Error al cargar el fondo del slider:', error);
    }
  };

  const handleSaveBackgroundMusic = async () => {
    setIsSavingBackgroundMusic(true);
    setBackgroundMusicMessage(null);

    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settings: { background_music_url: backgroundMusicUrl.trim() },
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'No se pudo guardar la música de fondo');
      }

      setBackgroundMusicUrl(backgroundMusicUrl.trim());
      setBackgroundMusicMessage({
        type: 'success',
        text: 'Enlace de música guardado. Recarga la página pública para aplicar el cambio.',
      });
    } catch (error) {
      console.error('Error al guardar la música de fondo:', error);
      setBackgroundMusicMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'No se pudo guardar la música de fondo',
      });
    } finally {
      setIsSavingBackgroundMusic(false);
    }
  };

  const handleHomeSliderBackgroundUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingHomeSliderBackground(true);
    try {
      const uploadData = new FormData();
      uploadData.append('file', file);
      uploadData.append('folder', 'home-slider');

      const response = await fetch('/api/upload', { method: 'POST', body: uploadData });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Error al subir la imagen');
      }
      setHomeSliderBackground(data.url);
    } catch (error) {
      console.error('Error al subir el fondo del slider:', error);
      alert(error instanceof Error ? error.message : 'Error al subir la imagen');
    } finally {
      setIsUploadingHomeSliderBackground(false);
      if (homeSliderBackgroundInputRef.current) {
        homeSliderBackgroundInputRef.current.value = '';
      }
    }
  };

  const handleSaveHomeSliderBackground = async () => {
    setIsSavingHomeSliderBackground(true);
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: { home_slider_background_url: homeSliderBackground } }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Error al guardar la imagen de fondo');
      }
      setHomeSliderBackgroundSaved(true);
      setTimeout(() => setHomeSliderBackgroundSaved(false), 3000);
    } catch (error) {
      console.error('Error al guardar el fondo del slider:', error);
      alert(error instanceof Error ? error.message : 'Error al guardar la imagen de fondo');
    } finally {
      setIsSavingHomeSliderBackground(false);
    }
  };

  // === SERVICIOS ===
  const fetchServices = async () => {
    try {
      const res = await fetch('/api/admin/home-services');
      const data = await res.json();
      if (data.success) setServices(data.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoadingServices(false);
    }
  };

  const openCreateServiceModal = () => {
    setEditingService(null);
    setServiceFormData({ ...emptyService, display_order: services.length + 1 });
    setIsServiceModalOpen(true);
  };

  const openEditServiceModal = (service: HomeService) => {
    setEditingService(service);
    setServiceFormData({
      title: service.title,
      description: service.description || '',
      icon: service.icon || 'info',
      link_url: service.link_url || '',
      display_order: service.display_order,
      is_active: service.is_active,
    });
    setIsServiceModalOpen(true);
  };

  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const url = editingService 
        ? `/api/admin/home-services/${editingService.id}` 
        : '/api/admin/home-services';
      const res = await fetch(url, {
        method: editingService ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serviceFormData),
      });

      if (res.ok) {
        fetchServices();
        setIsServiceModalOpen(false);
      } else {
        const error = await res.json();
        alert(error.message || 'Error al guardar');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al guardar');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteService = async (id: number) => {
    if (!confirm('¿Eliminar este servicio?')) return;
    
    try {
      const res = await fetch(`/api/admin/home-services/${id}`, { method: 'DELETE' });
      if (res.ok) fetchServices();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // === PÁGINAS DE INTERÉS ===
  const fetchInterestPages = async () => {
    try {
      const res = await fetch('/api/admin/interest-pages');
      const data = await res.json();
      if (data.success) setInterestPages(data.data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoadingPages(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const uploadFormData = new FormData();
      uploadFormData.append('file', file);
      uploadFormData.append('folder', 'interest-pages');

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });

      const data = await response.json();
      if (data.success) {
        setPageFormData(prev => ({ ...prev, image_url: data.url }));
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        alert(data.error || 'Error al subir la imagen');
      }
    } catch (error) {
      console.error('Error al subir imagen:', error);
      alert('Error al subir la imagen');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const openCreatePageModal = () => {
    setEditingPage(null);
    setPageFormData({ ...emptyPage, display_order: interestPages.length + 1 });
    setIsPageModalOpen(true);
  };

  const openEditPageModal = (page: InterestPage) => {
    setEditingPage(page);
    setPageFormData({
      title: page.title,
      description: page.description || '',
      image_url: page.image_url || '',
      link_url: page.link_url || '',
      display_order: page.display_order,
      is_active: page.is_active,
    });
    setIsPageModalOpen(true);
  };

  const handlePageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const url = editingPage 
        ? `/api/admin/interest-pages/${editingPage.id}` 
        : '/api/admin/interest-pages';
      const res = await fetch(url, {
        method: editingPage ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pageFormData),
      });

      if (res.ok) {
        fetchInterestPages();
        setIsPageModalOpen(false);
      } else {
        const error = await res.json();
        alert(error.message || 'Error al guardar');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al guardar');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePage = async (id: number) => {
    if (!confirm('¿Eliminar esta página de interés?')) return;
    
    try {
      const res = await fetch(`/api/admin/interest-pages/${id}`, { method: 'DELETE' });
      if (res.ok) fetchInterestPages();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // === HEADERS DE PÁGINAS ===
  const fetchPageHeaders = async () => {
    try {
      const res = await fetch('/api/admin/page-headers');
      const data = await res.json();
      if (data.success) {
        setPageHeaders(data.data || []);
        
        const initialFormState: Record<string, PageHeader> = {};
        const slugs = Object.keys(PAGE_LABELS);
        
        slugs.forEach(slug => {
          const existing = (data.data || []).find((h: PageHeader) => h.page_slug === slug);
          initialFormState[slug] = {
            page_slug: slug,
            title: existing?.title || '',
            subtitle: existing?.subtitle || '',
            image_url: existing?.image_url || '',
          };
        });
        setHeaderFormData(initialFormState);
      }
    } catch (error) {
      console.error('Error fetching headers:', error);
    } finally {
      setIsLoadingHeaders(false);
    }
  };

  const handleHeaderChange = (slug: string, field: keyof PageHeader, value: string) => {
    setHeaderFormData(prev => ({
      ...prev,
      [slug]: {
        ...prev[slug],
        [field]: value
      }
    }));
  };

  const handleHeaderImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, slug: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingHeaderSlug(slug);
    try {
      const uploadFormData = new FormData();
      uploadFormData.append('file', file);
      uploadFormData.append('folder', 'headers');

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData,
      });

      const data = await response.json();
      if (data.success) {
        handleHeaderChange(slug, 'image_url', data.url);
        if (headerFileInputRefs.current[slug]) {
          headerFileInputRefs.current[slug]!.value = '';
        }
      } else {
        alert(data.error || 'Error al subir la imagen');
      }
    } catch (error) {
      console.error('Error al subir imagen:', error);
      alert('Error al subir la imagen');
    } finally {
      setUploadingHeaderSlug(null);
      if (headerFileInputRefs.current[slug]) {
        headerFileInputRefs.current[slug]!.value = '';
      }
    }
  };

  const handleSaveHeader = async (slug: string) => {
    setSavingHeaderSlug(slug);
    try {
      const dataToSave = headerFormData[slug];
      const res = await fetch('/api/admin/page-headers', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page_slug: slug,
          title: dataToSave.title,
          subtitle: dataToSave.subtitle,
          image_url: dataToSave.image_url
        }),
      });

      if (res.ok) {
        fetchPageHeaders();
        setSavedSuccessSlug(slug);
        setTimeout(() => setSavedSuccessSlug(null), 3000);
      } else {
        const error = await res.json();
        alert(error.message || 'Error al guardar');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al guardar');
    } finally {
      setSavingHeaderSlug(null);
    }
  };

  // === SLIDER DE INICIO ===
  const fetchSlides = async () => {
    try {
      const res = await fetch('/api/admin/welcome-slides');
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'No se pudieron cargar los slides.');
      }
      setSlides(data.data || []);
      setSlidesError(null);
    } catch (error) {
      console.error('Error fetching slides:', error);
      setSlidesError(error instanceof Error ? error.message : 'No se pudieron cargar los slides.');
    } finally {
      setIsLoadingSlides(false);
    }
  };

  const openCreateSlideModal = () => {
    setEditingSlide(null);
    setSlideFormData({ ...emptySlide, display_order: slides.length + 1 });
    setIsSlideModalOpen(true);
  };

  const openEditSlideModal = (slide: WelcomeSlide) => {
    setEditingSlide(slide);
    setSlideFormData({
      title: slide.title,
      description: slide.description || '',
      image_url: slide.image_url || '',
      icon: slide.icon || 'info',
      link_url: slide.link_url || '',
      link_text: slide.link_text || 'Ver más',
      display_order: slide.display_order,
      is_active: slide.is_active,
    });
    setIsSlideModalOpen(true);
  };

  const handleSlideSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const url = editingSlide 
        ? `/api/admin/welcome-slides/${editingSlide.id}` 
        : '/api/admin/welcome-slides';
      const res = await fetch(url, {
        method: editingSlide ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(slideFormData),
      });

      if (res.ok) {
        fetchSlides();
        setIsSlideModalOpen(false);
      } else {
        const error = await res.json();
        alert(error.error || error.message || 'Error al guardar');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al guardar');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSlideImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const uploadData = new FormData();
      uploadData.append('file', file);
      uploadData.append('folder', 'welcome-slides');

      const response = await fetch('/api/upload', { method: 'POST', body: uploadData });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Error al subir la imagen');
      }
      setSlideFormData((previous) => ({ ...previous, image_url: data.url }));
    } catch (error) {
      console.error('Error al subir imagen del slide:', error);
      alert(error instanceof Error ? error.message : 'Error al subir la imagen');
    } finally {
      setIsUploading(false);
      if (slideImageInputRef.current) {
        slideImageInputRef.current.value = '';
      }
    }
  };

  const handleDeleteSlide = async (id: number) => {
    if (!confirm('¿Eliminar este slide?')) return;
    
    try {
      const res = await fetch(`/api/admin/welcome-slides/${id}`, { method: 'DELETE' });
      if (res.ok) fetchSlides();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const getSliderIconComponent = (iconName: string) => {
    const iconData = SLIDER_ICONS.find(i => i.value === iconName);
    return iconData ? iconData.icon : Info;
  };

  const getIconComponent = (iconName: string) => {
    const iconData = ICONS.find(i => i.value === iconName);
    return iconData ? iconData.icon : Info;
  };

  return (
    <div>
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Contenido de Páginas</h1>
            <p className="text-gray-500 mt-1">Gestiona servicios, páginas de interés, headers, slider y música de fondo</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'services'
                ? 'bg-emerald-100 text-emerald-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Grid className="w-4 h-4" />
            Servicios ({services.length})
          </button>
          <button
            onClick={() => setActiveTab('interest')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'interest'
                ? 'bg-emerald-100 text-emerald-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FileText className="w-4 h-4" />
            Páginas de Interés ({interestPages.length})
          </button>
          <button
            onClick={() => setActiveTab('headers')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'headers'
                ? 'bg-emerald-100 text-emerald-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Layout className="w-4 h-4" />
            Headers de Páginas
          </button>
          <button
            onClick={() => setActiveTab('slider')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'slider'
                ? 'bg-emerald-100 text-emerald-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Sliders className="w-4 h-4" />
            Slider de Inicio ({slides.length})
          </button>
          <button
            onClick={() => setActiveTab('music')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'music'
                ? 'bg-emerald-100 text-emerald-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Music className="w-4 h-4" />
            Música de fondo
          </button>
        </div>
      </div>

      {/* Tab Content: Servicios */}
      {activeTab === 'services' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <h2 className="font-semibold text-gray-900">Servicios del Home</h2>
            <button
              onClick={openCreateServiceModal}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nuevo Servicio
            </button>
          </div>

          {isLoadingServices ? (
            <div className="p-8 text-center text-gray-500">Cargando...</div>
          ) : services.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No hay servicios. Crea uno nuevo.
            </div>
          ) : (
            <div className="divide-y">
              {services.map((service) => {
                const IconComponent = getIconComponent(service.icon);
                return (
                  <div key={service.id} className="p-4 flex items-center gap-4 hover:bg-gray-50">
                    <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-gray-900">{service.title}</h3>
                        {!service.is_active && (
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded">
                            Inactivo
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 truncate">{service.description}</p>
                      <p className="text-xs text-gray-400 mt-1">Enlace: {service.link_url || 'Sin enlace'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditServiceModal(service)}
                        className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteService(service.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Páginas de Interés */}
      {activeTab === 'interest' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <h2 className="font-semibold text-gray-900">Páginas de Interés</h2>
            <button
              onClick={openCreatePageModal}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nueva Página
            </button>
          </div>

          {isLoadingPages ? (
            <div className="p-8 text-center text-gray-500">Cargando...</div>
          ) : interestPages.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No hay páginas de interés. Crea una nueva.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
              {interestPages.map((page) => (
                <div 
                  key={page.id} 
                  className="relative group rounded-lg overflow-hidden shadow-md"
                >
                  <div className="aspect-video bg-gray-100 relative">
                    {page.image_url ? (
                      <img 
                        src={page.image_url} 
                        alt={page.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-gray-300" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="px-4 text-white font-semibold">{page.title}</span>
                    </div>
                    {!page.is_active && (
                      <div className="absolute top-2 right-2 px-2 py-1 bg-gray-900/70 text-white text-xs rounded">
                        Inactivo
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => openEditPageModal(page)}
                      className="p-2 bg-white rounded-lg text-emerald-600 hover:bg-emerald-50"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeletePage(page.id)}
                      className="p-2 bg-white rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Headers de Páginas */}
      {activeTab === 'headers' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-gray-900">Headers de Páginas</h2>
            <p className="text-sm text-gray-500 mt-1">Configura las imágenes de cabecera, título y subtítulo para cada página principal.</p>
          </div>

          {isLoadingHeaders ? (
            <div className="p-8 text-center text-gray-500">Cargando headers...</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 bg-gray-50">
              {Object.entries(PAGE_LABELS).map(([slug, label]) => {
                const formData = headerFormData[slug] || { title: '', subtitle: '', image_url: '' };
                const isSavingThis = savingHeaderSlug === slug;
                const isUploadingThis = uploadingHeaderSlug === slug;
                const isSuccessThis = savedSuccessSlug === slug;

                return (
                  <div key={slug} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
                      <span className="font-medium text-gray-900">Página: {label}</span>
                      {isSuccessThis && (
                        <span className="text-emerald-600 flex items-center gap-1 text-sm font-medium">
                          <Check className="w-4 h-4" />
                          Guardado
                        </span>
                      )}
                    </div>
                    
                    <div className="p-4 space-y-4">
                      {/* Image Preview */}
                      <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200">
                        {formData.image_url ? (
                          <img 
                            key={formData.image_url}
                            src={formData.image_url} 
                            alt={`Header ${label}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                            <ImageIcon className="w-8 h-8 mb-2" />
                            <span className="text-sm">Sin imagen de cabecera</span>
                          </div>
                        )}
                      </div>

                      {/* Title & Subtitle */}
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Título
                          </label>
                          <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => handleHeaderChange(slug, 'title', e.target.value)}
                            placeholder="Ej. Nuestros Servicios"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Subtítulo
                          </label>
                          <input
                            type="text"
                            value={formData.subtitle}
                            onChange={(e) => handleHeaderChange(slug, 'subtitle', e.target.value)}
                            placeholder="Ej. Descubre lo que tenemos para ofrecerte"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                          />
                        </div>
                      </div>

                      {/* Image Upload/URL */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Imagen de fondo
                        </label>
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={formData.image_url}
                            onChange={(e) => handleHeaderChange(slug, 'image_url', e.target.value)}
                            placeholder="URL de la imagen (https://...)"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                          />
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">o</span>
                            <label className="flex-1">
                              <input
                                ref={(el) => { headerFileInputRefs.current[slug] = el; }}
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleHeaderImageUpload(e, slug)}
                                className="hidden"
                                disabled={isUploadingThis}
                              />
                              <div className={`flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer transition-colors border border-gray-300 text-sm ${isUploadingThis ? 'opacity-50 pointer-events-none' : ''}`}>
                                <Upload className="w-4 h-4" />
                                {isUploadingThis ? 'Subiendo...' : 'Subir desde el equipo'}
                              </div>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Save Button */}
                      <div className="pt-2 border-t mt-4 flex justify-end">
                        <button
                          onClick={() => handleSaveHeader(slug)}
                          disabled={isSavingThis}
                          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors text-sm font-medium"
                        >
                          <Save className="w-4 h-4" />
                          {isSavingThis ? 'Guardando...' : 'Guardar Cambios'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Slider de Inicio */}
      {activeTab === 'slider' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-gray-900">Slides de la Sección Bienvenidos</h2>
              <p className="text-xs text-gray-500 mt-0.5">Elementos deslizables con iconos blancos y enlaces directos</p>
            </div>
            <button
              onClick={openCreateSlideModal}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Nuevo Slide
            </button>
          </div>

          <div className="border-b p-4 md:p-6">
            <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-center">
              <div className="aspect-video overflow-hidden rounded-lg bg-gray-100">
                <img
                  key={homeSliderBackground}
                  src={homeSliderBackground || DEFAULT_HOME_SLIDER_BACKGROUND_URL}
                  alt="Vista previa del fondo del slider de inicio"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-gray-900">Imagen de fondo del slider</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Este fondo se muestra detrás de los slides de Bienvenidos en la página principal.
                  </p>
                </div>
                <input
                  type="url"
                  value={homeSliderBackground}
                  onChange={(e) => setHomeSliderBackground(e.target.value)}
                  aria-label="URL de la imagen de fondo del slider"
                  placeholder="URL de la imagen"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <label className="cursor-pointer rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-200">
                    <input
                      ref={homeSliderBackgroundInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleHomeSliderBackgroundUpload}
                      className="hidden"
                      disabled={isUploadingHomeSliderBackground}
                    />
                    {isUploadingHomeSliderBackground ? 'Subiendo...' : 'Subir imagen'}
                  </label>
                  <button
                    type="button"
                    onClick={handleSaveHomeSliderBackground}
                    disabled={isSavingHomeSliderBackground || isUploadingHomeSliderBackground}
                    className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    {isSavingHomeSliderBackground ? 'Guardando...' : 'Guardar fondo'}
                  </button>
                  {homeSliderBackgroundSaved && (
                    <span className="flex items-center gap-1 text-sm font-medium text-emerald-600">
                      <Check className="h-4 w-4" />
                      Guardado
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {slidesError ? (
            <div role="alert" className="p-8 text-center text-red-700">
              No se pudieron cargar los slides. Verifica la migración de welcome_slides.
              <p className="mt-2 text-sm">{slidesError}</p>
            </div>
          ) : isLoadingSlides ? (
            <div className="p-8 text-center text-gray-500">Cargando slides...</div>
          ) : slides.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No hay slides configurados. Haz clic en &quot;Nuevo Slide&quot; para agregar uno.
            </div>
          ) : (
            <div className="divide-y">
              {slides.map((slide) => {
                const IconComp = getSliderIconComponent(slide.icon);
                return (
                  <div key={slide.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-600 font-bold text-xs">
                        #{slide.display_order}
                      </div>
                      <div className="w-20 h-12 rounded-xl bg-[#002F57] flex items-center justify-center border border-white/10 shadow-sm flex-shrink-0 overflow-hidden">
                        {slide.image_url ? (
                          <img src={slide.image_url} alt={`Imagen de ${slide.title}`} className="h-full w-full object-cover" />
                        ) : (
                          <IconComp className="w-6 h-6 text-white" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-gray-900">{slide.title}</h3>
                          {!slide.is_active && (
                            <span className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded">
                              Inactivo
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 line-clamp-1 max-w-md">{slide.description}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                          <span className="font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                            {slide.link_url}
                          </span>
                          <span>Botón: &quot;{slide.link_text}&quot;</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditSlideModal(slide)}
                        className="p-2 text-gray-600 hover:text-emerald-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteSlide(slide.id)}
                        className="p-2 text-gray-600 hover:text-red-600 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'music' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="border-b p-4">
            <h2 className="flex items-center gap-2 font-semibold text-gray-900">
              <Music className="h-5 w-5 text-emerald-600" />
              Música de fondo
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Cambia la canción de YouTube que se reproduce en las páginas públicas.
            </p>
          </div>
          <div className="space-y-4 p-4 md:p-6">
            <div>
              <label
                htmlFor="pages-content-background-music-url"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Enlace de YouTube
              </label>
              <input
                id="pages-content-background-music-url"
                type="url"
                value={backgroundMusicUrl}
                onChange={(event) => {
                  setBackgroundMusicUrl(event.target.value);
                  setBackgroundMusicMessage(null);
                }}
                placeholder="https://youtu.be/..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500"
              />
              <p className="mt-2 text-sm text-gray-500">
                Deja el campo vacío para desactivar la música. Algunos navegadores pueden exigir que el visitante active el sonido.
              </p>
            </div>
            {backgroundMusicMessage && (
              <p
                role={backgroundMusicMessage.type === 'error' ? 'alert' : 'status'}
                className={
                  backgroundMusicMessage.type === 'success'
                    ? 'text-sm font-medium text-emerald-700'
                    : 'text-sm font-medium text-red-700'
                }
              >
                {backgroundMusicMessage.text}
              </p>
            )}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSaveBackgroundMusic}
                disabled={isSavingBackgroundMusic}
                className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {isSavingBackgroundMusic ? 'Guardando...' : 'Guardar música'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Servicio */}
      {isServiceModalOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onClick={() => setIsServiceModalOpen(false)}
        >
          <div 
            className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-lg font-semibold">
                {editingService ? 'Editar Servicio' : 'Nuevo Servicio'}
              </h2>
              <button
                onClick={() => setIsServiceModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleServiceSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={serviceFormData.title}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  rows={3}
                  value={serviceFormData.description}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Icono
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {ICONS.map((icon) => {
                    const IconComp = icon.icon;
                    return (
                      <button
                        key={icon.value}
                        type="button"
                        onClick={() => setServiceFormData({ ...serviceFormData, icon: icon.value })}
                        className={`p-3 rounded-lg border-2 flex flex-col items-center gap-1 transition-all ${
                          serviceFormData.icon === icon.value
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <IconComp className="w-5 h-5" />
                        <span className="text-xs">{icon.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Enlace (URL)
                </label>
                <input
                  type="text"
                  value={serviceFormData.link_url}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, link_url: e.target.value })}
                  placeholder="/horarios"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Orden
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={serviceFormData.display_order}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, display_order: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer mt-6">
                    <input
                      type="checkbox"
                      checked={serviceFormData.is_active}
                      onChange={(e) => setServiceFormData({ ...serviceFormData, is_active: e.target.checked })}
                      className="w-4 h-4 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Activo</span>
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsServiceModalOpen(false)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Página de Interés */}
      {isPageModalOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onClick={() => setIsPageModalOpen(false)}
        >
          <div 
            className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-lg font-semibold">
                {editingPage ? 'Editar Página' : 'Nueva Página de Interés'}
              </h2>
              <button
                onClick={() => setIsPageModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePageSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={pageFormData.title}
                  onChange={(e) => setPageFormData({ ...pageFormData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  rows={2}
                  value={pageFormData.description}
                  onChange={(e) => setPageFormData({ ...pageFormData, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Imagen
                </label>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={pageFormData.image_url}
                    onChange={(e) => setPageFormData({ ...pageFormData, image_url: e.target.value })}
                    placeholder="URL de la imagen (https://...)"
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">o</span>
                    <label className="flex-1">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={isUploading}
                      />
                      <div className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg cursor-pointer transition-colors border border-gray-300">
                        <Upload className="w-4 h-4" />
                        {isUploading ? 'Subiendo...' : 'Subir desde el equipo'}
                      </div>
                    </label>
                  </div>
                </div>
                {pageFormData.image_url && (
                  <div className="mt-2 rounded-lg overflow-hidden h-32 bg-gray-100">
                    <img 
                      key={pageFormData.image_url}
                      src={pageFormData.image_url} 
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Enlace (URL)
                </label>
                <input
                  type="text"
                  value={pageFormData.link_url}
                  onChange={(e) => setPageFormData({ ...pageFormData, link_url: e.target.value })}
                  placeholder="/pagina o https://..."
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Orden
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={pageFormData.display_order}
                    onChange={(e) => setPageFormData({ ...pageFormData, display_order: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer mt-6">
                    <input
                      type="checkbox"
                      checked={pageFormData.is_active}
                      onChange={(e) => setPageFormData({ ...pageFormData, is_active: e.target.checked })}
                      className="w-4 h-4 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Activo</span>
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsPageModalOpen(false)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Guardando...' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Slide */}
      {isSlideModalOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onClick={() => setIsSlideModalOpen(false)}
        >
          <div 
            className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-lg font-semibold">
                {editingSlide ? 'Editar Slide de Inicio' : 'Nuevo Slide de Inicio'}
              </h2>
              <button
                onClick={() => setIsSlideModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSlideSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  required
                  value={slideFormData.title}
                  onChange={(e) => setSlideFormData({ ...slideFormData, title: e.target.value })}
                  placeholder="Ej: Horarios de Misas"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Imagen de este slide
                </label>
                <input
                  type="text"
                  value={slideFormData.image_url || ''}
                  onChange={(e) => setSlideFormData({ ...slideFormData, image_url: e.target.value })}
                  placeholder="URL de la imagen (opcional)"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
                <div className="mt-2 flex items-center gap-3">
                  <label className={`cursor-pointer rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 ${isUploading ? 'pointer-events-none opacity-50' : ''}`}>
                    <input
                      ref={slideImageInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleSlideImageUpload}
                      className="hidden"
                      disabled={isUploading}
                    />
                    {isUploading ? 'Subiendo...' : 'Subir imagen'}
                  </label>
                  <span className="text-xs text-gray-500">Elige una imagen distinta para cada slide.</span>
                </div>
                {slideFormData.image_url && (
                  <div className="mt-3 h-36 overflow-hidden rounded-lg bg-gray-100">
                    <img
                      key={slideFormData.image_url}
                      src={slideFormData.image_url}
                      alt="Vista previa del slide"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  rows={2}
                  value={slideFormData.description}
                  onChange={(e) => setSlideFormData({ ...slideFormData, description: e.target.value })}
                  placeholder="Breve descripción del servicio o acceso..."
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Icono (Vectorial Blanco)
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 max-h-44 overflow-y-auto p-1 border rounded-lg bg-gray-50">
                  {SLIDER_ICONS.map((icon) => {
                    const IconComp = icon.icon;
                    const isSelected = slideFormData.icon === icon.value;
                    return (
                      <button
                        key={icon.value}
                        type="button"
                        onClick={() => setSlideFormData({ ...slideFormData, icon: icon.value })}
                        className={`p-2 rounded-lg border flex flex-col items-center gap-1 transition-all ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-300'
                            : 'border-gray-200 bg-gray-900/80 text-white hover:border-gray-400'
                        }`}
                        title={icon.label}
                      >
                        <IconComp className="w-5 h-5 text-white" />
                        <span className="text-[10px] truncate max-w-[50px]">{icon.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Enlace (URL) *
                  </label>
                  <input
                    type="text"
                    required
                    value={slideFormData.link_url}
                    onChange={(e) => setSlideFormData({ ...slideFormData, link_url: e.target.value })}
                    placeholder="/horarios, /servicios..."
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Texto del Botón
                  </label>
                  <input
                    type="text"
                    value={slideFormData.link_text}
                    onChange={(e) => setSlideFormData({ ...slideFormData, link_text: e.target.value })}
                    placeholder="Ver más, Ver Horarios..."
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Orden de visualización
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={slideFormData.display_order}
                    onChange={(e) => setSlideFormData({ ...slideFormData, display_order: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer mt-6">
                    <input
                      type="checkbox"
                      checked={slideFormData.is_active}
                      onChange={(e) => setSlideFormData({ ...slideFormData, is_active: e.target.checked })}
                      className="w-4 h-4 text-emerald-600 rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">Slide Activo</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsSlideModalOpen(false)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Guardando...' : 'Guardar Slide'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
