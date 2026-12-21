import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

/**
 * ─── Shape of the `categories` prop ────────────────────────────────────────
 *
 * categories: Array<{
 *   id: string;
 *   name: string;
 *   images: Array<{
 *     id: string | number;
 *     src: string;          // original (full size) – used in the lightbox
 *     thumb?: string;       // optional thumbnail – used on grid cards
 *     title?: string;
 *     description?: string;
 *   }>
 * }>
 *
 * Thumbnails are derived automatically from `src` if `thumb` is not given:
 *   /images/wedding/image1.jpg  →  /thumbnails/wedding/image1.webp
 *
 * <PhotoGallery categories={myCategories} />
 * ────────────────────────────────────────────────────────────────────────────
 */

// ─── Fallback demo data ─────────────────────────────────────────────────────
// १. सर्व फोटो त्यांच्या अचूक क्रमात व फोल्डरनुसार आपोआप तयार करण्यासाठी
const createCategoryImages = (subCategory, folderName, filePrefix, count, description) =>
  Array.from({ length: count }, (_, i) => {
    const num = i + 1;
    return {
      id: `${subCategory.toLowerCase()}-${num}`,
      subCategory,
     src: `/images/wedding/${folderName}/${filePrefix} ${num}.jpg`,
      title: `${filePrefix} ${num}`,
      description,
    };
  });

const WEDDING_IMAGES = [
  ...createCategoryImages("Cover", "Cover", "Cover", 8, "अल्बम कव्हर डिझाइन"),
  ...createCategoryImages("Couple", "Couple", "Couple", 32, "जोड्याचे सुंदर क्षण"),
  ...createCategoryImages("Muhurthmedh", "Muhurthmedh", "Muhurthmedh", 4, "मंगल सोहळ्याची सुरुवात"),
  ...createCategoryImages("Mehandi", "Mehandi", "Mehandi", 5, "मेहंदीचा सुंदर रंग"),
  ...createCategoryImages("Engagement", "Engagement", "Engagement", 13, "नात्याची गोड सुरुवात"),
  ...createCategoryImages("Haldi", "Haldi", "Haldi", 20, "हळदीचा सोनेरी रंग"),
  ...createCategoryImages("Welcome", "Welcome", "Welcome", 9, "स्वागत सोहळा"),
  ...createCategoryImages("Bride", "Bride", "Bride", 13, "वधूचे देखणे रूप"),
  ...createCategoryImages("Groom", "Groom", "Groom", 6, "वराचा राजेशाही थाट"),
  ...createCategoryImages("Vidhi", "Vidhi", "Vidhi", 31, "परंपरेचा साज"),
  ...createCategoryImages("Group", "Group", "Group", 15, "सपरिवार सुंदर क्षण"),
];


const DEFAULT_CATEGORIES = [
  {
    id: "wedding",
    name: "Wedding",
    subCategories: [
      "All",
      "Cover",
      "Couple",
      "Muhurthmedh",
      "Mehandi",
      "Engagement",
      "Haldi",
      "Welcome",
      "Bride",
      "Groom",
      "Vidhi",
      "Group",
    ],
    images: WEDDING_IMAGES,
  },

  // याखाली तुमची जुनी 'logos' व इतर कॅटेगरी तशीच राहू द्या
{
    id: "logos",
    name: "Logos",
    images: [
      { id: "logo-1", src: "/images/logo/image1.jpg", title: "logo 1", description: "Concert poster, letterpress print." },
      { id: "logo-2", src: "/images/logo/image2.jpg", title: "logo 2", description: "Limited-run screen print series." },
      { id: "logo-3", src: "/images/logo/image3.jpg", title: "logo 3", description: "Poster for the spring showcase." },
    ],
  },

  {
    id: "typography",
    name: "Typography",
    images: [
      { id: "typography-1", src: "/images/typography/image1.png", title: "", description: "Hand-drawn lettering study." },
      { id: "typography-2", src: "/images/typography/image2.png", title: "", description: "Weight and width variations." },
      { id: "typography-3", src: "/images/typography/image3.png", title: "", description: "Set for a magazine feature spread." },
      { id: "typography-4", src: "/images/typography/image4.png", title: "", description: "Hand-drawn lettering study." },
      { id: "typography-5", src: "/images/typography/image5.png", title: "", description: "Weight and width variations." },
      { id: "typography-6", src: "/images/typography/image6.png", title: "", description: "Set for a magazine feature spread." },
      { id: "typography-7", src: "/images/typography/image7.png", title: "", description: "Hand-drawn lettering study." },
      { id: "typography-8", src: "/images/typography/image8.png", title: "", description: "Weight and width variations." },
      { id: "typography-9", src: "/images/typography/image9.png", title: "", description: "Set for a magazine feature spread." },
      { id: "typography-10", src: "/images/typography/image10.png", title: "", description: "Hand-drawn lettering study." },
      { id: "typography-11", src: "/images/typography/image11.png", title: "", description: "Weight and width variations." },
      { id: "typography-12", src: "/images/typography/image12.png", title: "", description: "Set for a magazine feature spread." },
      { id: "typography-13", src: "/images/typography/image13.jpg", title: "", description: "Hand-drawn lettering study." },
      { id: "typography-14", src: "/images/typography/image14.jpg", title: "", description: "Weight and width variations." },
      { id: "typography-15", src: "/images/typography/image15.jpg", title: "", description: "Set for a magazine feature spread." },
      { id: "typography-16", src: "/images/typography/image16.jpg", title: "", description: "Hand-drawn lettering study." },
      { id: "typography-17", src: "/images/typography/image17.jpg", title: "", description: "Weight and width variations." },
      { id: "typography-18", src: "/images/typography/image18.jpg", title: "", description: "Set for a magazine feature spread." },
      { id: "typography-19", src: "/images/typography/image19.jpg", title: "", description: "Hand-drawn lettering study." },
      { id: "typography-20", src: "/images/typography/image20.jpg", title: "", description: "Weight and width variations." },
      { id: "typography-21", src: "/images/typography/image21.jpg", title: "", description: "Set for a magazine feature spread." },
      { id: "typography-22", src: "/images/typography/image22.jpg", title: "", description: "Hand-drawn lettering study." },
      { id: "typography-23", src: "/images/typography/image23.jpg", title: "", description: "Weight and width variations." },
      { id: "typography-24", src: "/images/typography/image24.jpg", title: "", description: "Set for a magazine feature spread." },
      { id: "typography-25", src: "/images/typography/image25.jpg", title: "Calligraphy 1", description: "Set for a magazine feature spread." },
      { id: "typography-26", src: "/images/typography/image26.jpg", title: "Calligraphy 2", description: "Set for a magazine feature spread." },
      { id: "typography-27", src: "/images/typography/image27.jpg", title: "Calligraphy 3", description: "Set for a magazine feature spread." },
    ],
  },

  {
    id: "invitation-card",
    name: "Invitation Card",
    images: [
      { id: "invite-1", src: "/images/invitation-card/image1.jpg", title: "", description: "Foil-stamped card, front and back." },
      { id: "invite-2", src: "/images/invitation-card/image2.jpg", title: "", description: "Matching invite and envelope liner." },
      { id: "invite-3", src: "/images/invitation-card/image3.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "invite-4", src: "/images/invitation-card/image4.jpg", title: "", description: "Foil-stamped card, front and back." },
      { id: "invite-5", src: "/images/invitation-card/image5.jpg", title: "", description: "Matching invite and envelope liner." },
      { id: "invite-6", src: "/images/invitation-card/image6.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "invite-7", src: "/images/invitation-card/image7.jpg", title: "", description: "Foil-stamped card, front and back." },
      { id: "invite-8", src: "/images/invitation-card/image8.jpg", title: "", description: "Matching invite and envelope liner." },
      { id: "invite-9", src: "/images/invitation-card/image9.jpg", title: "", description: "Letterpress edge, deckled paper." },
    ],
  },

  {
    id: "social-media-poster",
    name: "Social Media Poster",
    images: [
      { id: "Social-1", src: "/images/Social/image1.jpg", title: "", description: "Foil-stamped card, front and back." },
      { id: "Social-2", src: "/images/Social/image2.jpg", title: "", description: "Matching invite and envelope liner." },
      { id: "Social-3", src: "/images/Social/image3.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "Social-4", src: "/images/Social/image4.jpg", title: "", description: "Foil-stamped card, front and back." },
      { id: "Social-5", src: "/images/Social/image5.jpg", title: "", description: "Matching invite and envelope liner." },
      { id: "Social-6", src: "/images/Social/image6.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "Social-7", src: "/images/Social/image7.jpg", title: "", description: "Foil-stamped card, front and back." },
      { id: "Social-8", src: "/images/Social/image8.png", title: "", description: "Matching invite and envelope liner." },
      { id: "Social-9", src: "/images/Social/image9.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "Social-10", src: "/images/Social/image10.jpg", title: "", description: "Foil-stamped card, front and back." },
      { id: "Social-11", src: "/images/Social/image11.jpg", title: "", description: "Matching invite and envelope liner." },
      { id: "Social-12", src: "/images/Social/image12.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "Social-13", src: "/images/Social/image13.jpg", title: "", description: "Foil-stamped card, front and back." },
      { id: "Social-14", src: "/images/Social/image14.jpg", title: "", description: "Matching invite and envelope liner." },
      { id: "Social-15", src: "/images/Social/image15.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "Social-16", src: "/images/Social/image16.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "Social-17", src: "/images/Social/image17.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "Social-18", src: "/images/Social/image18.jpg", title: "", description: "Letterpress edge, deckled paper." },
      { id: "Social-19", src: "/images/Social/image19.jpg", title: "", description: "Letterpress edge, deckled paper." },
    ],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Converts an original image path into its thumbnail path.
 *   /images/wedding/image1.jpg   → /thumbnails/wedding/image1.webp
 *   /images/typography/image1.png → /thumbnails/typography/image1.webp
 */
export function getThumbnail(src) {
  return src
    .replace(/^\/images\//, "/thumbnails/")
    .replace(/\.[^./]+$/, ".webp");
}

export function buildCategoriesFromCounts(
  countsByFolder,
  { extension = "jpg", labelize = defaultLabelize } = {}
) {
  return Object.entries(countsByFolder).map(([folder, count]) => ({
    id: folder,
    name: labelize(folder),
    images: Array.from({ length: count }, (_, i) => {
      const src = `/images/${folder}/image${i + 1}.${extension}`;
      return {
        id: `${folder}-${i + 1}`,
        src,
        thumb: getThumbnail(src),
      };
    }),
  }));
}

function defaultLabelize(folder) {
  return folder
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// ─── Icons ───────────────────────────────────────────────────────────────────

const IconClose = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const IconChevronLeft = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const IconChevronRight = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const IconRotate = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 12a9 9 0 1 1-3.05-6.77" />
    <path d="M21 4v5h-5" />
  </svg>
);

const IconZoom = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);

const IconArrowUp = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

const SPAN_CYCLE = ["tall", "normal", "wide", "normal", "tall", "normal", "wide", "normal"];

// ─── Lightbox (uses the ORIGINAL full-size image) ────────────────────────────

function Lightbox({ image, current, total, onClose, onPrev, onNext }) {
  const [rotation, setRotation] = useState(0);

  // Reset rotation when displayed image changes
  useEffect(() => {
    setRotation(0);
  }, [image?.id]);

  // Lock page scroll while lightbox is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
      if (e.key.toLowerCase() === "r") setRotation((r) => (r + 90) % 360);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  if (!image) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm p-2 sm:p-4"
      onClick={onClose}
    >
      {/* Counter */}
      {total > 1 && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-white/10 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur z-20">
          {current + 1} / {total}
        </div>
      )}

      {/* Rotate + Close */}
      <div className="absolute top-3 sm:top-5 right-3 sm:right-5 z-20 flex items-center gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setRotation((r) => (r + 90) % 360);
          }}
          title="Rotate"
          className="w-9 h-9 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <IconRotate className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <button
          onClick={onClose}
          title="Close"
          className="w-9 h-9 sm:w-10 sm:h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <IconClose className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Previous */}
      {total > 1 && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-2 sm:left-4 md:left-8 z-20 w-9 h-9 sm:w-11 sm:h-11 bg-white/10 hover:bg-white/25 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <IconChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}

      {/* Image + Caption */}
      <AnimatePresence mode="wait">
        <motion.div
          key={image.id}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center justify-center w-full h-full"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="flex items-center justify-center w-full h-full"
            style={{ width: "100vw", height: "82vh", overflow: "hidden", padding: "0" }}
          >
            {/* ORIGINAL image (image.src), not the thumbnail */}
            <motion.img
              src={image.src}
              alt={image.title || ""}
              draggable={false}
              animate={{ rotate: rotation }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="object-contain rounded-2xl shadow-2xl select-none"
              style={{ width: "100%", height: "100%", maxWidth: "none", maxHeight: "none" }}
            />
          </div>

          {/* Caption */}
          {(image.title || image.description) && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-4 text-center max-w-xl px-2"
            >
              {image.title && (
                <p className="text-white font-semibold text-base">{image.title}</p>
              )}
              {image.description && (
                <p className="text-white/70 text-sm mt-1">{image.description}</p>
              )}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Next */}
      {total > 1 && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-2 sm:right-4 md:right-8 z-20 w-9 h-9 sm:w-11 sm:h-11 bg-white/10 hover:bg-white/25 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <IconChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}
    </motion.div>
  );
}

// ─── Skeleton ────────────────────────────────────────────────────────────────

function ImageSkeleton() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

// ─── One masonry tile (uses the THUMBNAIL, falls back to original) ───────────

function GalleryTile({ image, span, delay, onClick }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  const [hovered, setHovered] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Thumbnail for the grid; falls back to the original if it's missing
  const [imgSrc, setImgSrc] = useState(image.thumb || getThumbnail(image.src));

  const hasCaption = Boolean(image.title || image.description);

  const aspectRatio = span === "tall" ? "3/4" : span === "wide" ? "4/3" : "1/1";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ aspectRatio }}
    >
      {/* Skeleton */}
      {!loaded && <ImageSkeleton />}

      {/* Thumbnail image */}
      <motion.img
        src={imgSrc}
        alt={image.title || ""}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (imgSrc !== image.src) {
            setImgSrc(image.src); // thumbnail missing → fall back to original
          } else {
            setLoaded(true); // original also failed → stop the skeleton
          }
        }}
        className={`w-full h-full object-cover block transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        animate={{ scale: hovered && loaded ? 1.07 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Hover gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered && loaded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Bottom overlay */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: hovered && loaded ? 1 : 0,
          y: hovered && loaded ? 0 : 10,
        }}
        transition={{ duration: 0.28 }}
      >
        {image.title && (
          <p className="text-white text-sm font-semibold leading-tight">{image.title}</p>
        )}

        {image.description && (
          <p
            className="text-white/70 text-xs mt-0.5"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {image.description}
          </p>
        )}

        <div
          className={`flex items-center gap-1.5 text-white/85 text-xs font-semibold ${
            hasCaption ? "mt-2" : ""
          }`}
        >
          <IconZoom className="w-3 h-3" />
          <span>View full size</span>
        </div>
      </motion.div>

      {/* Top zoom indicator */}
      <motion.div
        className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-md"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{
          opacity: hovered && loaded ? 1 : 0,
          scale: hovered && loaded ? 1 : 0.7,
        }}
        transition={{ duration: 0.25 }}
      >
        <IconZoom className="w-3.5 h-3.5 text-orange-500" />
      </motion.div>
    </motion.div>
  );
}

// ─── Category Section ────────────────────────────────────────────────────────

function CategorySection({ name, images, startIndex, onImageClick, showHeader }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const col1 = images.filter((_, i) => i % 3 === 0);
  const col2 = images.filter((_, i) => i % 3 === 1);
  const col3 = images.filter((_, i) => i % 3 === 2);

  const renderCol = (items, colDelay, offset) =>
    items.map((image, rowIdx) => {
      const localIndex = offset + rowIdx * 3;

      return (
        <GalleryTile
          key={image.id ?? localIndex}
          image={image}
          span={SPAN_CYCLE[localIndex % SPAN_CYCLE.length]}
          delay={colDelay + rowIdx * 0.07}
          onClick={() => onImageClick(startIndex + localIndex)}
        />
      );
    });

  if (images.length === 0) return null;

  return (
    <section ref={ref} className="mb-12">
      {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 700 }}
              className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100"
            >
              {name}
            </h2>

            <p className="text-slate-400 dark:text-slate-500 text-sm">
              {images.length} photo{images.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="mt-3 h-px bg-gradient-to-r from-orange-200 dark:from-orange-800 via-yellow-100 dark:via-orange-900/30 to-transparent" />
        </motion.div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="flex flex-col gap-4">{renderCol(col1, 0, 0)}</div>
        <div className="flex flex-col gap-4">{renderCol(col2, 0.1, 1)}</div>
        <div className="hidden lg:flex flex-col gap-4">{renderCol(col3, 0.2, 2)}</div>
      </div>
    </section>
  );
}

// ─── Back To Top ─────────────────────────────────────────────────────────────

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, x: -12 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.7, x: -12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={scrollToTop}
          title="Back to top"
          className="fixed bottom-6 left-6 z-[999] w-11 h-11 sm:w-12 sm:h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-lg shadow-orange-300/40 flex items-center justify-center transition-colors"
        >
          <IconArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function PhotoGallery({ categories = DEFAULT_CATEGORIES }) {
  const [activeTab, setActiveTab] = useState("all");
  const [activeSubTab, setActiveSubTab] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // सध्याच्या निवडलेल्या मुख्य कॅटेगरीचा डेटा
  const activeCategoryObj = useMemo(
    () => categories.find((c) => c.id === activeTab),
    [categories, activeTab]
  );

  // सब-कॅटेगरीनुसार फिल्टर केलेले सेक्शन्स
  const sectionsToRender = useMemo(() => {
    const baseSections =
      activeTab === "all"
        ? categories
        : categories.filter((c) => c.id === activeTab);

    return baseSections.map((cat) => {
      if (
        cat.id === activeTab &&
        cat.subCategories &&
        activeSubTab !== "All"
      ) {
        return {
          ...cat,
          name: `${cat.name} - ${activeSubTab}`,
          images: (cat.images || []).filter(
            (img) => img.subCategory === activeSubTab
          ),
        };
      }
      return cat;
    });
  }, [categories, activeTab, activeSubTab]);

  const visibleImages = useMemo(
    () => sectionsToRender.flatMap((c) => c.images || []),
    [sectionsToRender]
  );

  // मुख्य टॅब बदलल्यावर सब-कॅटेगरी "All" वर रिसेट करा आणि लाईटबॉक्स बंद करा
  useEffect(() => {
    setActiveSubTab("All");
    setLightboxIndex(null);
  }, [activeTab]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeSubTab]);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () =>
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + visibleImages.length) % visibleImages.length : null
    );

  const goNext = () =>
    setLightboxIndex((i) =>
      i !== null ? (i + 1) % visibleImages.length : null
    );

  let runningIndex = 0;

  const tabClass = (active) =>
    `px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
      active
        ? "bg-orange-500 border-orange-500 text-white shadow-sm shadow-orange-200/60"
        : "bg-white dark:bg-[#1c2535] border-orange-100 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-orange-300"
    }`;

  const subTabClass = (active) =>
    `px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
      active
        ? "bg-orange-500 border-orange-500 text-white shadow-sm shadow-orange-200/60"
        : "bg-white dark:bg-[#1c2535] border-orange-100 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-orange-300"
    }`;

  return (
    <div
      className="bg-[#FFFBF5] dark:bg-[#111827] py-10"
      style={{ fontFamily: "'Nunito', 'Segoe UI', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=Fraunces:ital,wght@0,600;0,700;1,600&display=swap');
      `}</style>

      <div className="max-w-7xl mt-[-10] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category filter tabs */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setActiveTab("all")}
              className={tabClass(activeTab === "all")}
            >
              All
            </button>

            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveTab(c.id)}
                className={tabClass(activeTab === c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}

        {/* Sub-category filter tabs (फक्त Wedding सारखी subCategories असलेली कॅटेगरी निवडल्यावर दिसेल) */}
        {activeCategoryObj?.subCategories && (
          <div className="flex flex-wrap gap-2 mb-10 pt-2 border-t border-orange-100/80 dark:border-white/10">
            {activeCategoryObj.subCategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubTab(sub)}
                className={subTabClass(activeSubTab === sub)}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* जर सब-कॅटेगरी नसेल तर खालची जागा राखण्यासाठी */}
        {!activeCategoryObj?.subCategories && <div className="mb-6" />}

        {sectionsToRender.map((cat) => {
          const images = cat.images || [];
          const startIndex = runningIndex;
          runningIndex += images.length;

          return (
            <CategorySection
              key={cat.id}
              name={cat.name}
              images={images}
              startIndex={startIndex}
              onImageClick={openLightbox}
              showHeader
            />
          );
        })}

        {visibleImages.length === 0 && (
          <p className="text-center text-slate-400 dark:text-slate-500 py-16">
            No photos to show yet.
          </p>
        )}
      </div>

      <ScrollToTopButton />

      <AnimatePresence>
        {lightboxIndex !== null && visibleImages[lightboxIndex] && (
          <Lightbox
            image={visibleImages[lightboxIndex]}
            current={lightboxIndex}
            total={visibleImages.length}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
