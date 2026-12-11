import { useEffect, useState } from 'react';
import { Lock, Plus, Trash2, Upload, LogOut, FolderPlus, Scissors, Star, Users, MessageSquare, Pencil } from 'lucide-react';
import type { BrandId, SubServiceItem } from '../types';
import { useAppStore } from '../store/useAppStore';

const ADMIN_PASSCODE = 'tba2026';

export default function AdminPage() {
  const [isAuthed, setIsAuthed] = useState(
    () => sessionStorage.getItem('tba_admin_auth') === 'true'
  );
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeBrand, setActiveBrand] = useState<BrandId>('beauty-atelier');
  const [activeTab, setActiveTab] = useState<'categories' | 'services' | 'gallery' | 'reviews' | 'appointments' | 'customers'>('categories');

  const {
    categories,
    services,
    gallery,
    reviews,
    bookings,
    whatsappNumber,
    bankDetails,
    fetchAllData,
    addCategory,
    updateCategory,
    deleteCategory,
    addService,
    updateService,
    deleteService,
    addGalleryItem,
    deleteGalleryItem,
    addReview,
    deleteReview,
    updateWhatsappNumber,
    updateBankDetails,
  } = useAppStore();

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // Form states
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [editingCatId, setEditingCatId] = useState<string | null>(null);

  const [srvName, setSrvName] = useState('');
  const [srvCatId, setSrvCatId] = useState('');
  const [srvDesc, setSrvDesc] = useState('');
  const [srvPrice, setSrvPrice] = useState('');
  const [srvDuration, setSrvDuration] = useState('');
  const [srvFiles, setSrvFiles] = useState<File[]>([]);
  const [srvLengths, setSrvLengths] = useState<{ length: string; price: string }[]>([]);
  const [lenInput, setLenInput] = useState('');
  const [lenPriceInput, setLenPriceInput] = useState('');
  const [srvSubServices, setSrvSubServices] = useState<SubServiceItem[]>([]);
  const [subSrvInput, setSubSrvInput] = useState('');
  const [subLenInput, setSubLenInput] = useState('');
  const [subLenPriceInput, setSubLenPriceInput] = useState('');
  const [subLengthsDraft, setSubLengthsDraft] = useState<{ length: string; price: string }[]>([]);
  const [editingSrvId, setEditingSrvId] = useState<string | null>(null);

  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState('');
  const [galCaption, setGalCaption] = useState('');
  const [galUrl, setGalUrl] = useState('');
  const [galFile, setGalFile] = useState<File | undefined>(undefined);
  const [uploading, setUploading] = useState(false);

  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revService, setRevService] = useState('');
  const [revComment, setRevComment] = useState('');
  const [waInput, setWaInput] = useState('');
  const [waSaved, setWaSaved] = useState(false);
  const [bankInput, setBankInput] = useState('');
  const [bankSaved, setBankSaved] = useState(false);

  useEffect(() => {
    setWaInput(whatsappNumber);
  }, [whatsappNumber]);

  useEffect(() => {
    setBankInput(bankDetails);
  }, [bankDetails]);

  const brandCategories = categories.filter((c) => c.brandId === activeBrand);
  const brandServices = services.filter((s) => s.brandId === activeBrand);
  const brandGallery = gallery.filter((g) => g.brandId === activeBrand);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      sessionStorage.setItem('tba_admin_auth', 'true');
      setIsAuthed(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect passcode. (Hint: tba2026)');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('tba_admin_auth');
    setIsAuthed(false);
    setPasscode('');
  };

  if (!isAuthed) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#FDF0F6] px-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-[#F2A7CA]/35 bg-[#F9DCEB]/60 p-8 shadow-sm"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2E232A] text-[#EC56A0]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-5 text-center font-serif text-3xl font-medium text-[#2E232A]">
            Studio Admin
          </h1>
          <p className="mt-2 text-center text-sm text-[#6E5463]">
            Enter your studio passcode to manage services, categories, and gallery.
          </p>

          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Passcode (xxx000)"
            className="mt-6 w-full rounded-xl border border-[#F2A7CA]/50 bg-[#FDF0F6] px-4 py-3 text-sm text-[#2E232A] outline-none focus:border-[#EC56A0]"
          />
          {authError && (
            <p className="mt-2 text-xs text-[#EC56A0]">{authError}</p>
          )}

          <button
            type="submit"
            className="mt-5 w-full rounded-full border border-[#EC56A0] bg-[#2E232A] py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#FDF0F6] transition-colors hover:bg-[#EC56A0]"
          >
            Unlock Dashboard
          </button>
        </form>
      </div>
    );
  }

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    if (editingCatId) {
      await updateCategory(editingCatId, {
        name: catName.trim(),
        description: catDesc.trim(),
      });
      setEditingCatId(null);
    } else {
      await addCategory({
        brandId: activeBrand,
        name: catName.trim(),
        description: catDesc.trim(),
        order: brandCategories.length + 1,
      });
    }
    setCatName('');
    setCatDesc('');
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetCat = srvCatId || brandCategories[0]?.id;
    if (!srvName.trim() || !targetCat) return;

    setUploading(true);

    const pendingSubLengths = [
      ...subLengthsDraft,
      ...(subLenInput.trim() && subLenPriceInput.trim()
        ? [{ length: subLenInput.trim(), price: subLenPriceInput.trim() }]
        : []),
    ];
    const finalSubServices: SubServiceItem[] = [
      ...srvSubServices,
      ...(subSrvInput.trim()
        ? [
            {
              name: subSrvInput.trim(),
              ...(pendingSubLengths.length > 0
                ? { lengthOptions: pendingSubLengths }
                : {}),
            },
          ]
        : []),
    ];

    if (editingSrvId) {
      await updateService(editingSrvId, {
        categoryId: targetCat,
        name: srvName.trim(),
        description: srvDesc.trim(),
        priceRange: srvPrice.trim() || undefined,
        duration: srvDuration.trim() || undefined,
        lengthOptions: srvLengths.length > 0 ? srvLengths : undefined,
        subServices: finalSubServices.length > 0 ? finalSubServices : undefined,
      });
      setEditingSrvId(null);
    } else {
      await addService(
        {
          brandId: activeBrand,
          categoryId: targetCat,
          name: srvName.trim(),
          description: srvDesc.trim(),
          priceRange: srvPrice.trim() || undefined,
          duration: srvDuration.trim() || undefined,
          ...(srvLengths.length > 0 ? { lengthOptions: srvLengths } : {}),
          ...(finalSubServices.length > 0 ? { subServices: finalSubServices } : {}),
        },
        srvFiles
      );
    }
    setUploading(false);
    setSrvName('');
    setSrvDesc('');
    setSrvPrice('');
    setSrvDuration('');
    setSrvFiles([]);
    setSrvLengths([]);
    setSrvSubServices([]);
    setSubSrvInput('');
    setSubLenInput('');
    setSubLenPriceInput('');
    setSubLengthsDraft([]);
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim() || (!galUrl.trim() && !galFile)) return;
    setUploading(true);
    await addGalleryItem(
      {
        brandId: activeBrand,
        title: galTitle.trim(),
        category: galCategory.trim() || undefined,
        caption: galCaption.trim() || undefined,
        imageUrl: galUrl.trim(),
      },
      galFile
    );
    setUploading(false);
    setGalTitle('');
    setGalCategory('');
    setGalCaption('');
    setGalUrl('');
    setGalFile(undefined);
  };

  return (
    <div className="min-h-screen bg-[#FDF0F6] px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 rounded-3xl border border-[#F2A7CA]/35 bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:h-fit lg:w-64">
          <div className="border-b border-[#F2A7CA]/25 pb-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EC56A0]">
              Tba.ng Management
            </p>
            <h1 className="mt-1 font-serif text-2xl font-semibold text-[#2E232A]">
              Admin Panel
            </h1>
          </div>

          {/* Studio Switcher */}
          <div className="mt-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6E5463]">
              Active Studio
            </p>
            <div className="mt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setActiveBrand('beauty-atelier')}
                className={`rounded-xl px-3.5 py-2 text-left text-xs font-medium transition-all ${
                  activeBrand === 'beauty-atelier'
                    ? 'bg-[#2E232A] text-[#FDF0F6]'
                    : 'bg-[#FDF0F6] text-[#6E5463] hover:text-[#2E232A]'
                }`}
              >
                The Beauty Atelier
              </button>
              <button
                type="button"
                onClick={() => setActiveBrand('strands-n-style')}
                className={`rounded-xl px-3.5 py-2 text-left text-xs font-medium transition-all ${
                  activeBrand === 'strands-n-style'
                    ? 'bg-[#2E232A] text-[#FDF0F6]'
                    : 'bg-[#FDF0F6] text-[#6E5463] hover:text-[#2E232A]'
                }`}
              >
                Strands &amp; Style
              </button>
            </div>
          </div>

          {/* Sidebar Navigation */}
          <nav className="mt-6 flex flex-row flex-wrap gap-1.5 lg:flex-col">
            {([
              { id: 'categories', label: 'Categories', count: categories.length },
              { id: 'services', label: 'Services', count: services.length },
              { id: 'gallery', label: 'Gallery', count: gallery.length },
              { id: 'reviews', label: 'Reviews', count: reviews.length },
              { id: 'appointments', label: 'Appointments', count: bookings.length },
              { id: 'customers', label: 'Customers', count: new Set(bookings.map((b) => b.clientPhone || b.clientName)).size },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#EC56A0] text-white shadow-sm'
                    : 'text-[#6E5463] hover:bg-[#FDF0F6] hover:text-[#2E232A]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] ${
                    activeTab === item.id
                      ? 'bg-white/20 text-white'
                      : 'bg-[#F9DCEB] text-[#EC56A0]'
                  }`}
                >
                  {item.count}
                </span>
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#F2A7CA]/50 px-4 py-2.5 text-xs font-medium text-[#6E5463] hover:border-[#EC56A0] hover:text-[#2E232A]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </aside>

        {/* Main Content */}
        <div className="min-w-0 flex-1">
        {/* Modern KPI Overview */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {[
            { label: 'Services', value: services.length },
            { label: 'Categories', value: categories.length },
            { label: 'Gallery', value: gallery.length },
            { label: 'Reviews', value: reviews.length },
            { label: 'Customers', value: bookings.length },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#F2A7CA]/30 bg-white p-4 shadow-sm"
            >
              <div className="text-xs font-medium uppercase tracking-wider text-[#6E5463]">
                {stat.label}
              </div>
              <div className="mt-1 font-serif text-2xl font-semibold text-[#2E232A]">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* WhatsApp Number Setting */}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!waInput.trim()) return;
            await updateWhatsappNumber(waInput.trim());
            setWaSaved(true);
            setTimeout(() => setWaSaved(false), 2500);
          }}
          className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-[#F2A7CA]/30 bg-white p-4 shadow-sm"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-[#6E5463]">
            Studio WhatsApp Number:
          </span>
          <input
            type="tel"
            value={waInput}
            onChange={(e) => setWaInput(e.target.value)}
            placeholder="2348000000000"
            className="rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3 py-1.5 text-sm text-[#2E232A] outline-none focus:border-[#EC56A0]"
          />
          <button
            type="submit"
            className="rounded-full bg-[#2E232A] px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[#FDF0F6] hover:bg-[#EC56A0]"
          >
            {waSaved ? 'Saved!' : 'Update'}
          </button>
        </form>

        {/* Bank Account Details Setting */}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await updateBankDetails(bankInput.trim());
            setBankSaved(true);
            setTimeout(() => setBankSaved(false), 2500);
          }}
          className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-[#F2A7CA]/30 bg-white p-4 shadow-sm"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-[#6E5463]">
            Bank Account Details:
          </span>
          <input
            type="text"
            value={bankInput}
            onChange={(e) => setBankInput(e.target.value)}
            placeholder="e.g. GTBank • 0123456789 • Tba.ng Studio"
            className="min-w-[260px] flex-1 rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3 py-1.5 text-sm text-[#2E232A] outline-none focus:border-[#EC56A0]"
          />
          <button
            type="submit"
            className="rounded-full bg-[#2E232A] px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-[#FDF0F6] hover:bg-[#EC56A0]"
          >
            {bankSaved ? 'Saved!' : 'Update'}
          </button>
        </form>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'categories' && (
            <div className="grid gap-8 lg:grid-cols-3">
              <form
                onSubmit={handleAddCategory}
                className="rounded-2xl border border-[#F2A7CA]/30 bg-[#F9DCEB]/50 p-6"
              >
                <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-[#2E232A]">
                  <FolderPlus className="h-4 w-4 text-[#EC56A0]" />
                  Add Category
                </h2>
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="Category name (e.g. Lashes)"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <textarea
                    rows={2}
                    value={catDesc}
                    onChange={(e) => setCatDesc(e.target.value)}
                    placeholder="Short description (optional)"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E232A] py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FDF0F6] hover:bg-[#EC56A0]"
                  >
                    <Plus className="h-4 w-4" />
                    {editingCatId ? 'Update Category' : 'Save Category'}
                  </button>
                  {editingCatId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(null);
                        setCatName('');
                        setCatDesc('');
                      }}
                      className="w-full rounded-full border border-[#F2A7CA]/50 py-2 text-xs font-medium text-[#6E5463] hover:text-[#2E232A]"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-3 lg:col-span-2">
                {brandCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between rounded-xl border border-[#F2A7CA]/30 bg-[#FDF0F6] p-4"
                  >
                    <div>
                      <h3 className="font-serif text-lg font-medium text-[#2E232A]">
                        {cat.name}
                      </h3>
                      {cat.description && (
                        <p className="text-xs text-[#6E5463]">{cat.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCatId(cat.id);
                          setCatName(cat.name);
                          setCatDesc(cat.description ?? '');
                        }}
                        className="rounded-lg p-2 text-[#6E5463] hover:bg-[#F9DCEB] hover:text-[#EC56A0]"
                        title="Edit category"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCategory(cat.id)}
                        className="rounded-lg p-2 text-[#6E5463] hover:bg-[#F9DCEB] hover:text-[#EC56A0]"
                        title="Delete category"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="grid gap-8 lg:grid-cols-3">
              <form
                onSubmit={handleAddService}
                className="rounded-2xl border border-[#F2A7CA]/30 bg-[#F9DCEB]/50 p-6"
              >
                <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-[#2E232A]">
                  <Scissors className="h-4 w-4 text-[#EC56A0]" />
                  Add Service
                </h2>
                <div className="mt-4 space-y-3">
                  <select
                    value={srvCatId || brandCategories[0]?.id || ''}
                    onChange={(e) => setSrvCatId(e.target.value)}
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  >
                    {brandCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={srvName}
                    onChange={(e) => setSrvName(e.target.value)}
                    placeholder="Service name"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <textarea
                    rows={2}
                    value={srvDesc}
                    onChange={(e) => setSrvDesc(e.target.value)}
                    placeholder="Short description (optional)"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={srvPrice}
                      onChange={(e) => setSrvPrice(e.target.value)}
                      placeholder="Price (e.g. ₦25,000)"
                      className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3 py-2 text-sm outline-none focus:border-[#EC56A0]"
                    />
                    <input
                      type="text"
                      value={srvDuration}
                      onChange={(e) => setSrvDuration(e.target.value)}
                      placeholder="Duration (e.g. 90 mins)"
                      className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3 py-2 text-sm outline-none focus:border-[#EC56A0]"
                    />
                  </div>
                  <div className="rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6]/70 p-3">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E5463]">
                      Length &amp; Prices (Optional)
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={lenInput}
                        onChange={(e) => setLenInput(e.target.value)}
                        placeholder='Length (e.g. 14")'
                        className="w-1/2 rounded-lg border border-[#F2A7CA]/40 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#EC56A0]"
                      />
                      <input
                        type="text"
                        value={lenPriceInput}
                        onChange={(e) => setLenPriceInput(e.target.value)}
                        placeholder="Price (e.g. ₦35,000)"
                        className="w-1/2 rounded-lg border border-[#F2A7CA]/40 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#EC56A0]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!lenInput.trim() || !lenPriceInput.trim()) return;
                          setSrvLengths([
                            ...srvLengths,
                            { length: lenInput.trim(), price: lenPriceInput.trim() },
                          ]);
                          setLenInput('');
                          setLenPriceInput('');
                        }}
                        className="shrink-0 rounded-lg bg-[#2E232A] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#EC56A0]"
                      >
                        Add
                      </button>
                    </div>
                    {srvLengths.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {srvLengths.map((opt, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] text-[#2E232A] ring-1 ring-[#F2A7CA]/40"
                          >
                            {opt.length} — {opt.price}
                            <button
                              type="button"
                              onClick={() =>
                                setSrvLengths(srvLengths.filter((_, i) => i !== idx))
                              }
                              className="ml-1 text-[#EC56A0] hover:text-[#2E232A]"
                            >
                              &times;
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6]/70 p-3">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E5463]">
                      Sub-services (Optional)
                    </label>
                    <input
                      type="text"
                      value={subSrvInput}
                      onChange={(e) => setSubSrvInput(e.target.value)}
                      placeholder="Sub-service name (e.g. Knotless Braids)"
                      className="mt-2 w-full rounded-lg border border-[#F2A7CA]/40 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#EC56A0]"
                    />
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={subLenInput}
                        onChange={(e) => setSubLenInput(e.target.value)}
                        placeholder='Length (e.g. 14")'
                        className="w-1/2 rounded-lg border border-[#F2A7CA]/40 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#EC56A0]"
                      />
                      <input
                        type="text"
                        value={subLenPriceInput}
                        onChange={(e) => setSubLenPriceInput(e.target.value)}
                        placeholder="Price (e.g. ₦35,000)"
                        className="w-1/2 rounded-lg border border-[#F2A7CA]/40 bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#EC56A0]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (!subSrvInput.trim()) return;
                        const hasLen = subLenInput.trim() && subLenPriceInput.trim();
                        setSrvSubServices([
                          ...srvSubServices,
                          {
                            name: subSrvInput.trim(),
                            ...(hasLen
                              ? {
                                  lengthOptions: [
                                    {
                                      length: subLenInput.trim(),
                                      price: subLenPriceInput.trim(),
                                    },
                                  ],
                                }
                              : {}),
                          },
                        ]);
                        setSubSrvInput('');
                        setSubLenInput('');
                        setSubLenPriceInput('');
                      }}
                      className="mt-2 w-full rounded-lg bg-[#2E232A] py-1.5 text-xs font-medium text-white hover:bg-[#EC56A0]"
                    >
                      Add Sub-service
                    </button>
                    {srvSubServices.length > 0 && (
                      <div className="mt-2 space-y-1.5">
                        {srvSubServices.map((sub, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[11px] text-[#2E232A] ring-1 ring-[#F2A7CA]/40"
                          >
                            <div>
                              <span className="font-medium">{sub.name}</span>
                              {sub.lengthOptions && sub.lengthOptions.length > 0 && (
                                <span className="ml-1.5 text-[#EC56A0]">
                                  ({sub.lengthOptions.map((l) => `${l.length}: ${l.price}`).join(', ')})
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setSrvSubServices(srvSubServices.filter((_, i) => i !== idx))
                              }
                              className="ml-2 text-[#EC56A0] hover:text-[#2E232A]"
                            >
                              &times;
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#6E5463]">
                      Service Pictures (Optional)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) =>
                        setSrvFiles(Array.from(e.target.files ?? []))
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3 py-2 text-xs text-[#6E5463] file:mr-3 file:rounded-full file:border-0 file:bg-[#2E232A] file:px-3 file:py-1 file:text-[11px] file:text-[#FDF0F6]"
                    />
                    {srvFiles.length >= 1 && (
                      <p className="mt-1 text-[11px] text-[#6E5463]">
                        {srvFiles.length} picture{srvFiles.length > 1 ? 's' : ''} selected.
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E232A] py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FDF0F6] hover:bg-[#EC56A0] disabled:opacity-50"
                  >
                    <Plus className="h-4 w-4" />
                    {uploading ? 'Uploading...' : editingSrvId ? 'Update Service' : 'Save Service'}
                  </button>
                  {editingSrvId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSrvId(null);
                        setSrvName('');
                        setSrvDesc('');
                        setSrvPrice('');
                        setSrvDuration('');
                        setSrvLengths([]);
                      }}
                      className="w-full rounded-full border border-[#F2A7CA]/50 py-2 text-xs font-medium text-[#6E5463] hover:text-[#2E232A]"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-3 lg:col-span-2">
                {brandServices.map((srv) => (
                  <div
                    key={srv.id}
                    className="flex items-start justify-between gap-4 rounded-xl border border-[#F2A7CA]/30 bg-[#FDF0F6] p-4"
                  >
                    <div>
                      <h3 className="font-serif text-lg font-medium text-[#2E232A]">
                        {srv.name}
                      </h3>
                      <p className="text-xs text-[#6E5463]">{srv.description}</p>
                      <div className="mt-1.5 flex gap-3 text-[11px] text-[#EC56A0]">
                        {srv.priceRange && <span>{srv.priceRange}</span>}
                        {srv.duration && <span>&bull; {srv.duration}</span>}
                      </div>
                      {srv.images && srv.images.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {srv.images.map((imgUrl, idx) => (
                            <img
                              key={idx}
                              src={imgUrl}
                              alt={`${srv.name} ${idx + 1}`}
                              className="h-12 w-12 rounded-lg border border-[#F2A7CA]/30 object-cover"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingSrvId(srv.id);
                          setSrvCatId(srv.categoryId);
                          setSrvName(srv.name);
                          setSrvDesc(srv.description);
                          setSrvPrice(srv.priceRange ?? '');
                          setSrvDuration(srv.duration ?? '');
                          setSrvLengths(srv.lengthOptions ?? []);
                          setSrvSubServices(srv.subServices ?? []);
                        }}
                        className="rounded-lg p-2 text-[#6E5463] hover:bg-[#F9DCEB] hover:text-[#EC56A0]"
                        title="Edit service"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteService(srv.id)}
                        className="rounded-lg p-2 text-[#6E5463] hover:bg-[#F9DCEB] hover:text-[#EC56A0]"
                        title="Delete service"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="grid gap-8 lg:grid-cols-3">
              <form
                onSubmit={handleAddGallery}
                className="rounded-2xl border border-[#F2A7CA]/30 bg-[#F9DCEB]/50 p-6"
              >
                <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-[#2E232A]">
                  <Upload className="h-4 w-4 text-[#EC56A0]" />
                  Upload Portfolio Image
                </h2>
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={galTitle}
                    onChange={(e) => setGalTitle(e.target.value)}
                    placeholder="Title (e.g. Wispy Hybrid Set)"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <input
                    type="text"
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value)}
                    placeholder="Category label (optional)"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <input
                    type="text"
                    value={galCaption}
                    onChange={(e) => setGalCaption(e.target.value)}
                    placeholder="Short caption (optional)"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <input
                    type="url"
                    value={galUrl}
                    onChange={(e) => setGalUrl(e.target.value)}
                    placeholder="Image URL (or upload file below)"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#EC56A0]/50 bg-[#FDF0F6] px-3.5 py-3 text-xs text-[#6E5463] hover:bg-[#F9DCEB]">
                    <Upload className="h-4 w-4 text-[#EC56A0]" />
                    <span>{galFile ? galFile.name : 'Choose image file'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setGalFile(e.target.files?.[0])}
                    />
                  </label>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E232A] py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FDF0F6] hover:bg-[#EC56A0] disabled:opacity-50"
                  >
                    {uploading ? 'Uploading...' : 'Add to Gallery'}
                  </button>
                </div>
              </form>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
                {brandGallery.map((item) => (
                  <div
                    key={item.id}
                    className="group relative overflow-hidden rounded-xl border border-[#F2A7CA]/30 bg-[#FDF0F6]"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-48 w-full object-cover"
                    />
                    <div className="flex items-center justify-between p-3.5">
                      <div>
                        <h3 className="font-serif text-base font-medium text-[#2E232A]">
                          {item.title}
                        </h3>
                        {item.category && (
                          <p className="text-[11px] text-[#EC56A0]">{item.category}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteGalleryItem(item.id)}
                        className="rounded-lg p-2 text-[#6E5463] hover:bg-[#F9DCEB] hover:text-[#EC56A0]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid gap-8 lg:grid-cols-3">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!revName.trim() || !revComment.trim()) return;
                  await addReview({
                    name: revName.trim(),
                    rating: revRating,
                    service: revService.trim() || undefined,
                    comment: revComment.trim(),
                  });
                  setRevName('');
                  setRevRating(5);
                  setRevService('');
                  setRevComment('');
                }}
                className="rounded-2xl border border-[#F2A7CA]/30 bg-white p-6 shadow-sm"
              >
                <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-[#2E232A]">
                  <MessageSquare className="h-4 w-4 text-[#EC56A0]" />
                  Add Client Review
                </h2>
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="Client name"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <select
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Star{r > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={revService}
                    onChange={(e) => setRevService(e.target.value)}
                    placeholder="Service (optional)"
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <textarea
                    rows={3}
                    required
                    value={revComment}
                    onChange={(e) => setRevComment(e.target.value)}
                    placeholder="Review comment..."
                    className="w-full rounded-xl border border-[#F2A7CA]/40 bg-[#FDF0F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#EC56A0]"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E232A] py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FDF0F6] hover:bg-[#EC56A0]"
                  >
                    <Plus className="h-4 w-4" />
                    Save Review
                  </button>
                </div>
              </form>

              <div className="space-y-3 lg:col-span-2">
                {reviews.length === 0 ? (
                  <p className="rounded-2xl border border-[#F2A7CA]/30 bg-white p-6 text-sm text-[#6E5463]">
                    No reviews added yet.
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="flex items-start justify-between gap-4 rounded-2xl border border-[#F2A7CA]/30 bg-white p-4 shadow-sm"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-serif text-lg font-medium text-[#2E232A]">
                            {rev.name}
                          </h3>
                          <span className="inline-flex items-center gap-0.5 text-xs text-[#EC56A0]">
                            <Star className="h-3.5 w-3.5 fill-[#EC56A0]" />
                            {rev.rating}
                          </span>
                        </div>
                        {rev.service && (
                          <p className="text-[11px] font-medium text-[#EC56A0]">
                            {rev.service}
                          </p>
                        )}
                        <p className="mt-1 text-xs text-[#6E5463]">{rev.comment}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteReview(rev.id)}
                        className="rounded-lg p-2 text-[#6E5463] hover:bg-[#F9DCEB] hover:text-[#EC56A0]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'appointments' && (
            <div className="rounded-2xl border border-[#F2A7CA]/30 bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-[#2E232A]">
                <Users className="h-4 w-4 text-[#EC56A0]" />
                Appointments ({bookings.length})
              </h2>
              {bookings.length === 0 ? (
                <p className="mt-4 text-sm text-[#6E5463]">
                  No appointments yet. Bookings submitted from /booking will appear here.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#F2A7CA]/30 text-xs uppercase tracking-wider text-[#6E5463]">
                        <th className="py-3 pr-4">Customer</th>
                        <th className="py-3 pr-4">Phone / WhatsApp</th>
                        <th className="py-3 pr-4">Service</th>
                        <th className="py-3 pr-4">Date &amp; Time</th>
                        <th className="py-3 pr-4">Receipt</th>
                        <th className="py-3">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2A7CA]/20">
                      {bookings.map((b) => (
                        <tr key={b.id} className="text-[#2E232A]">
                          <td className="py-3 pr-4 font-medium">{b.clientName}</td>
                          <td className="py-3 pr-4 text-[#6E5463]">{b.clientPhone}</td>
                          <td className="py-3 pr-4">{b.serviceName}</td>
                          <td className="py-3 pr-4 text-[#6E5463]">
                            {b.date} &bull; {b.timeSlot}
                          </td>
                          <td className="py-3 pr-4">
                            {b.receiptUrl ? (
                              <a
                                href={b.receiptUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block rounded-full bg-[#F9DCEB] px-3 py-1 text-xs font-medium text-[#EC56A0] hover:bg-[#EC56A0] hover:text-white"
                              >
                                View Receipt
                              </a>
                            ) : (
                              <span className="text-xs text-[#6E5463]">Pay after service</span>
                            )}
                          </td>
                          <td className="py-3 text-xs text-[#6E5463]">
                            {b.notes || '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'customers' && (
            <div className="rounded-2xl border border-[#F2A7CA]/30 bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-serif text-xl font-medium text-[#2E232A]">
                <Users className="h-4 w-4 text-[#EC56A0]" />
                Customers
              </h2>
              {bookings.length === 0 ? (
                <p className="mt-4 text-sm text-[#6E5463]">
                  No customers yet.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#F2A7CA]/30 text-xs uppercase tracking-wider text-[#6E5463]">
                        <th className="py-3 pr-4">Name</th>
                        <th className="py-3 pr-4">Phone / WhatsApp</th>
                        <th className="py-3 pr-4">Total Bookings</th>
                        <th className="py-3">Last Service</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2A7CA]/20">
                      {Array.from(
                        bookings.reduce((map, b) => {
                          const key = b.clientPhone || b.clientName;
                          const existing = map.get(key);
                          if (!existing) {
                            map.set(key, {
                              name: b.clientName,
                              phone: b.clientPhone,
                              count: 1,
                              lastService: b.serviceName,
                            });
                          } else {
                            existing.count += 1;
                          }
                          return map;
                        }, new Map<string, { name: string; phone: string; count: number; lastService: string }>())
                      ).map(([key, c]) => (
                        <tr key={key} className="text-[#2E232A]">
                          <td className="py-3 pr-4 font-medium">{c.name}</td>
                          <td className="py-3 pr-4 text-[#6E5463]">{c.phone}</td>
                          <td className="py-3 pr-4">{c.count}</td>
                          <td className="py-3 text-[#6E5463]">{c.lastService}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
}

