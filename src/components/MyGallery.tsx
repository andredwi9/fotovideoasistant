import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Check,
  ClipboardList,
  Download,
  Edit3,
  Eye,
  FolderOpen,
  LayoutGrid,
  Lightbulb,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import type {
  GalleryMediaItem,
  GeneratedContentIdea,
  SavedEvaluation,
  SavedShotList,
  SavedStoryboard,
} from '../types';
import { deleteMediaItem, saveMediaItem, updateMediaMetadata } from '../utils/storage';

interface MyGalleryProps {
  mediaItems: GalleryMediaItem[];
  savedIdeas: GeneratedContentIdea[];
  savedShotLists: SavedShotList[];
  savedStoryboards: SavedStoryboard[];
  savedEvaluations: SavedEvaluation[];
  onBack: () => void;
  onRefreshMedia: () => Promise<void>;
  onDeleteProject: (
    kind: 'idea' | 'shotlist' | 'storyboard' | 'evaluation',
    id: string
  ) => void;
}

type GalleryFilter = 'all' | 'photo' | 'video' | 'storyboard' | 'shotlist' | 'idea' | 'evaluation';

export function MyGallery({
  mediaItems,
  savedIdeas,
  savedShotLists,
  savedStoryboards,
  savedEvaluations,
  onBack,
  onRefreshMedia,
  onDeleteProject,
}: MyGalleryProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [mediaUrls, setMediaUrls] = useState<Record<string, string>>({});
  const [previewItem, setPreviewItem] = useState<GalleryMediaItem | null>(null);
  const [editingMedia, setEditingMedia] = useState<GalleryMediaItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [editTechnique, setEditTechnique] = useState('');
  const [uploadTechnique, setUploadTechnique] = useState('Rule of Thirds · Natural Light');

  useEffect(() => {
    const map: Record<string, string> = {};
    for (const item of mediaItems) {
      map[item.id] = URL.createObjectURL(item.blob);
    }
    setMediaUrls(map);
    return () => {
      Object.values(map).forEach((u) => URL.revokeObjectURL(u));
    };
  }, [mediaItems]);

  const handleUploadMedia = async (file: File | undefined) => {
    if (!file) return;
    const isVideo = file.type.startsWith('video/');
    const newItem: GalleryMediaItem = {
      id: `upload-${Date.now()}`,
      type: isVideo ? 'video' : 'photo',
      title: file.name.replace(/\.[^.]+$/, ''),
      caption: 'Diunggah langsung ke My Gallery',
      technique: uploadTechnique.trim() || 'Smartphone Practice',
      createdAt: new Date().toISOString(),
      mimeType: file.type || (isVideo ? 'video/mp4' : 'image/jpeg'),
      blob: file,
    };
    await saveMediaItem(newItem);
    await onRefreshMedia();
  };

  const handleSaveEdit = async () => {
    if (!editingMedia) return;
    await updateMediaMetadata(editingMedia.id, {
      title: editTitle.trim() || editingMedia.title,
      caption: editCaption.trim(),
      technique: editTechnique.trim(),
    });
    setEditingMedia(null);
    await onRefreshMedia();
  };

  const handleDeleteMedia = async (id: string) => {
    await deleteMediaItem(id);
    if (previewItem?.id === id) setPreviewItem(null);
    await onRefreshMedia();
  };

  const handleDownloadMedia = (item: GalleryMediaItem) => {
    const url = mediaUrls[item.id];
    if (!url) return;
    const ext = item.type === 'video' ? 'webm' : 'jpg';
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const filteredMedia = mediaItems.filter((m) => {
    if (filter === 'all') return true;
    if (filter === 'photo') return m.type === 'photo';
    if (filter === 'video') return m.type === 'video';
    return false;
  });

  const showStoryboards = filter === 'all' || filter === 'storyboard';
  const showShotLists = filter === 'all' || filter === 'shotlist';
  const showIdeas = filter === 'all' || filter === 'idea';
  const showEvaluations = filter === 'all' || filter === 'evaluation';

  const totalCount =
    mediaItems.length +
    savedStoryboards.length +
    savedShotLists.length +
    savedIdeas.length +
    savedEvaluations.length;

  const filterTabs: { id: GalleryFilter; label: string }[] = [
    { id: 'all', label: `Semua (${totalCount})` },
    { id: 'photo', label: `Foto (${mediaItems.filter((m) => m.type === 'photo').length})` },
    { id: 'video', label: `Video (${mediaItems.filter((m) => m.type === 'video').length})` },
    { id: 'storyboard', label: `Storyboard (${savedStoryboards.length})` },
    { id: 'shotlist', label: `Shot List (${savedShotLists.length})` },
    { id: 'idea', label: `Ide Konten (${savedIdeas.length})` },
    { id: 'evaluation', label: `Evaluasi (${savedEvaluations.length})` },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#102030] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#082B40] dark:text-white">
              My Gallery
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Galeri lokal perangkat (IndexedDB untuk foto/video &amp; penyimpanan proyek Anda)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={uploadTechnique}
            onChange={(e) => setUploadTechnique(e.target.value)}
            aria-label="Teknik yang digunakan saat unggah"
            placeholder="Info teknik (mis. Rule of Thirds)"
            className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-[#082B40] dark:text-white w-52"
          />
          <label className="min-h-[42px] px-4 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer">
            <Upload className="w-4 h-4" aria-hidden="true" />
            Upload Foto / Video
            <input
              type="file"
              accept="image/*,video/*"
              className="sr-only"
              onChange={(e) => void handleUploadMedia(e.target.files?.[0])}
            />
          </label>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
              filter === tab.id
                ? 'bg-[#005AA9] border-[#005AA9] text-white'
                : 'bg-white dark:bg-[#102030] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Empty State */}
      {totalCount === 0 && (
        <div className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <FolderOpen className="w-10 h-10 text-slate-400 mx-auto" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#082B40] dark:text-white">
            Galeri Lokal Masih Kosong
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Mulai ambil foto di Camera Assistant, unggah hasil praktik, atau simpan Ide Konten, Shot List, Storyboard, dan Evaluasi Mandiri Anda.
          </p>
        </div>
      )}

      {/* Photo & Video Grid */}
      {filteredMedia.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-[#082B40] dark:text-white">
            Media Foto &amp; Video ({filteredMedia.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedia.map((item) => {
              const url = mediaUrls[item.id];
              return (
                <article
                  key={item.id}
                  className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-slate-950 relative overflow-hidden">
                    {item.type === 'video' ? (
                      <video src={url} className="w-full h-full object-cover" />
                    ) : (
                      <img src={url} alt={item.title} className="w-full h-full object-cover" />
                    )}
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#082B40]/85 text-white text-[11px] font-medium inline-flex items-center gap-1">
                      {item.type === 'video' ? (
                        <Video className="w-3 h-3 text-[#00B4D8]" aria-hidden="true" />
                      ) : (
                        <Camera className="w-3 h-3 text-[#00B4D8]" aria-hidden="true" />
                      )}
                      {item.type === 'video' ? 'Video' : 'Foto'}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-[#082B40] dark:text-white truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                        {item.caption || 'Tanpa caption'}
                      </p>
                      <p className="text-[11px] text-[#005AA9] dark:text-[#00B4D8] font-medium mt-1.5">
                        Teknik: {item.technique}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          Lihat
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingMedia(item);
                            setEditTitle(item.title);
                            setEditCaption(item.caption);
                            setEditTechnique(item.technique);
                          }}
                          className="min-h-[36px] px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer"
                          aria-label={`Edit ${item.title}`}
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          Edit
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDownloadMedia(item)}
                          className="min-h-[36px] min-w-[36px] rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-[#005AA9] dark:text-[#00B4D8] cursor-pointer"
                          aria-label={`Download ${item.title}`}
                        >
                          <Download className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteMedia(item.id)}
                          className="min-h-[36px] min-w-[36px] rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 flex items-center justify-center text-[#EF4444] cursor-pointer"
                          aria-label={`Hapus ${item.title}`}
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Saved Storyboards */}
      {showStoryboards && savedStoryboards.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-[#082B40] dark:text-white flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
            Storyboard Tersimpan ({savedStoryboards.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedStoryboards.map((sb) => (
              <div
                key={sb.id}
                className="bg-white dark:bg-[#102030] rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#082B40] dark:text-white truncate">{sb.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {sb.frames.length} adegan · {sb.templateName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteProject('storyboard', sb.id)}
                  className="p-2 rounded-lg text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                  aria-label={`Hapus storyboard ${sb.title}`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Saved Shot Lists */}
      {showShotLists && savedShotLists.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-[#082B40] dark:text-white flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
            Shot List Tersimpan ({savedShotLists.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedShotLists.map((sl) => (
              <div
                key={sl.id}
                className="bg-white dark:bg-[#102030] rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#082B40] dark:text-white truncate">{sl.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {sl.shots.length} shot · {sl.location} · {sl.platform}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteProject('shotlist', sl.id)}
                  className="p-2 rounded-lg text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                  aria-label={`Hapus shot list ${sl.title}`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Saved Content Ideas */}
      {showIdeas && savedIdeas.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-[#082B40] dark:text-white flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
            Ide Konten Tersimpan ({savedIdeas.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedIdeas.map((idea) => (
              <div
                key={idea.id}
                className="bg-white dark:bg-[#102030] rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-bold text-[#082B40] dark:text-white">{idea.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {idea.input.category} · {idea.input.platform} · {idea.input.duration}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{idea.hook}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteProject('idea', idea.id)}
                  className="p-2 rounded-lg text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/30 shrink-0 cursor-pointer"
                  aria-label={`Hapus ide ${idea.title}`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Saved Self Assessments */}
      {showEvaluations && savedEvaluations.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-[#082B40] dark:text-white flex items-center gap-2">
            <Check className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
            Hasil Evaluasi Mandiri ({savedEvaluations.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {savedEvaluations.map((ev) => (
              <div
                key={ev.id}
                className="bg-white dark:bg-[#102030] rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#082B40] dark:text-white truncate">
                    {ev.workTitle}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {ev.mode === 'photo' ? 'Fotografi' : 'Videografi'} · Skor{' '}
                    <strong className="text-[#005AA9] dark:text-[#00B4D8]">{ev.finalScore}</strong> ({ev.category})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteProject('evaluation', ev.id)}
                  className="p-2 rounded-lg text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                  aria-label={`Hapus evaluasi ${ev.workTitle}`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Preview Media Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${previewItem.title}`}
        >
          <div className="bg-white dark:bg-[#102030] rounded-2xl max-w-2xl w-full overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#082B40] dark:text-white truncate">
                {previewItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="min-h-[38px] min-w-[38px] rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center cursor-pointer"
                aria-label="Tutup pratinjau"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[60vh]">
              {previewItem.type === 'video' ? (
                <video src={mediaUrls[previewItem.id]} controls className="max-h-[60vh] w-full" />
              ) : (
                <img
                  src={mediaUrls[previewItem.id]}
                  alt={previewItem.title}
                  className="max-h-[60vh] object-contain"
                />
              )}
            </div>
            <div className="p-4 text-xs space-y-1">
              <p className="text-slate-700 dark:text-slate-200">{previewItem.caption}</p>
              <p className="text-[#005AA9] dark:text-[#00B4D8] font-semibold">
                Teknik: {previewItem.technique}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Edit Metadata Modal */}
      {editingMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Informasi Karya"
        >
          <div className="bg-white dark:bg-[#102030] rounded-2xl max-w-md w-full p-5 space-y-4">
            <h3 className="text-base font-bold text-[#082B40] dark:text-white">
              Edit Judul, Caption &amp; Teknik
            </h3>
            <div className="space-y-3 text-sm">
              <div className="space-y-1">
                <label htmlFor="edit-media-title" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Judul
                </label>
                <input
                  id="edit-media-title"
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="edit-media-caption" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Caption
                </label>
                <textarea
                  id="edit-media-caption"
                  rows={2}
                  value={editCaption}
                  onChange={(e) => setEditCaption(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="edit-media-tech" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Teknik yang Digunakan
                </label>
                <input
                  id="edit-media-tech"
                  type="text"
                  value={editTechnique}
                  onChange={(e) => setEditTechnique(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingMedia(null)}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => void handleSaveEdit()}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#005AA9] text-white text-xs font-semibold cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
