"use client";

import { useMemo, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { BookmarkSimple, Compass, MapPin, UserCircle } from "@phosphor-icons/react";

const imgImageGradientOverlay = "https://www.figma.com/api/mcp/asset/ae587a02-6a53-4535-923a-424e86fe076d";
const imgIconoirMenu = "https://www.figma.com/api/mcp/asset/c01b2134-8a21-402b-99bb-e4db49864d9b";
const imgEllipse = "https://www.figma.com/api/mcp/asset/5dce2b4c-6456-493a-bd91-063a31f85b01";
const imgEllipse1 = "https://www.figma.com/api/mcp/asset/147e2710-9549-41c9-9d4a-bc137587a8ea";

const DS = {
  fontFamily: "'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  color: {
    bgScreen: "#E9E7EA",
    card: "#FFFFFF",
    mist: "#F9FAFB",
    border: "#F3F4F6",
    coral: "#E8453C",
    coralInset: "#EE6B64",
    coralBorder: "#5B0F0B",
    // WCAG-aware semantic text system for light surfaces.
    textPrimary: "#111827",
    textSecondary: "#374151",
    textTertiary: "#4B5563",
    textInverse: "#FFFFFF",
    textAccent: "#C73730",
    openGreen: "#2D7D46",
    photoPlaceholder: "#C9D0DC",
  },
  radius: {
    shell: 40,
    card: 24,
    btn: 12,
    input: 16,
    pill: 99,
  },
  shadow: {
    cardTop: "0px 8px 22px rgba(17,24,39,0.10), 0px 2px 6px rgba(17,24,39,0.06)",
    cardBack: "0px 2px 8px rgba(17,24,39,0.06)",
    shellCard: "0px 8px 22px rgba(17,24,39,0.10), 0px 2px 6px rgba(17,24,39,0.06)",
    bottomNav: "0px -2px 12px 0px rgba(0,0,0,0.06)",
    cta: "inset 0px 4px 4px 0px #EE6B64, 0px 4px 4px 0px rgba(221,220,220,0.25)",
  },
  type: {
    display: { fontSize: 26, lineHeight: "32px", letterSpacing: -0.3, fontWeight: 500 },
    h1: { fontSize: 22, lineHeight: "28px", letterSpacing: -0.2, fontWeight: 500 },
    body: { fontSize: 13, lineHeight: "20px", fontWeight: 400 },
    bodyMuted: { fontSize: 13, lineHeight: "20px", fontWeight: 400 },
    bodySmall: { fontSize: 12, lineHeight: "18px", fontWeight: 400 },
    labelLg: { fontSize: 14, lineHeight: "20px", fontWeight: 500, letterSpacing: 0 },
    labelMd: { fontSize: 11, lineHeight: "15px", fontWeight: 500, letterSpacing: 0.5 },
    labelSm: { fontSize: 10, lineHeight: "14px", fontWeight: 500, letterSpacing: 1 },
  },
} as const;

type Restaurant = {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  priceRange: string;
  distance: string;
  badge: string;
  isOpen: boolean;
  image: string;
};

const RESTAURANTS: Restaurant[] = [
  {
    id: 1,
    name: "Nkoyo",
    cuisine: "Nigerian Contemporary",
    rating: 4.8,
    reviews: 312,
    priceRange: "₦₦₦",
    distance: "1.2 km away",
    badge: "Trending",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 2,
    name: "The Larder",
    cuisine: "Modern European",
    rating: 4.6,
    reviews: 189,
    priceRange: "₦₦₦₦",
    distance: "2.8 km away",
    badge: "Editor's Pick",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 3,
    name: "Zuma Grill",
    cuisine: "Japanese Fusion",
    rating: 4.9,
    reviews: 527,
    priceRange: "₦₦₦₦₦",
    distance: "0.9 km away",
    badge: "Top Rated",
    isOpen: false,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: 4,
    name: "Buka & Co.",
    cuisine: "Street Food Elevated",
    rating: 4.5,
    reviews: 244,
    priceRange: "₦₦",
    distance: "3.1 km away",
    badge: "Local Favorite",
    isOpen: true,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
  },
];

function RestaurantCard({
  restaurant,
  stackIndex,
  totalCards,
  isTop,
  note,
  onNoteChange,
  onSwipe,
}: {
  restaurant: Restaurant;
  stackIndex: number;
  totalCards: number;
  isTop: boolean;
  note: string;
  onNoteChange: (restaurantId: number, value: string) => void;
  onSwipe: (direction: "left" | "right", restaurant: Restaurant) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-11, 11]);
  const likeOpacity = useTransform(x, [0, 60, 150], [0, 0.4, 1]);
  const skipOpacity = useTransform(x, [-150, -60, 0], [1, 0.4, 0]);
  const stackOffset = totalCards - 1 - stackIndex;
  const visibleDepth = Math.min(stackOffset, 3);
  const baseY = visibleDepth * 12;
  const baseScale = 1 - visibleDepth * 0.035;
  const baseOpacity = 1 - visibleDepth * 0.09;

  const style = useMemo(
    () => ({
      position: "absolute" as const,
      left: 15,
      top: 137,
      width: 360,
      height: 541,
      borderRadius: DS.radius.card,
      transformOrigin: "bottom center",
      zIndex: 20 + stackIndex,
      x: isTop ? x : 0,
      rotate: isTop ? rotate : 0,
      cursor: isTop ? "cell" : "default",
      boxShadow: isTop ? DS.shadow.cardTop : DS.shadow.cardBack,
      overflow: "hidden",
      background: DS.color.card,
    }),
    [isTop, rotate, stackIndex, x],
  );

  const handleDragEnd = (_: never, info: { offset: { x: number }; velocity: { x: number } }) => {
    const shouldSwipe = Math.abs(info.offset.x) > 120 || Math.abs(info.velocity.x) > 650;
    if (!shouldSwipe) {
      animate(x, 0, { type: "spring", stiffness: 420, damping: 34, mass: 0.7 });
      return;
    }
    const direction: "left" | "right" = info.offset.x > 0 ? "right" : "left";
    const targetX = direction === "right" ? 520 : -520;
    animate(x, targetX, { duration: 0.24, ease: "easeOut" });
    setTimeout(() => onSwipe(direction, restaurant), 180);
  };

  return (
    <motion.div
      style={style}
      initial={false}
      animate={{ y: baseY, scale: baseScale, opacity: isTop ? 1 : Math.max(0.72, baseOpacity) }}
      drag={isTop ? "x" : false}
      dragElastic={0.14}
      dragMomentum
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={isTop ? handleDragEnd : undefined}
      whileDrag={isTop ? { scale: 1.012, cursor: "cell" } : undefined}
      transition={{ type: "spring", stiffness: 360, damping: 32, mass: 0.75 }}
    >
      {isTop && (
        <>
          <motion.div style={{ position: "absolute", left: 20, top: 20, zIndex: 3, opacity: likeOpacity, background: DS.color.coral, color: DS.color.textInverse, fontSize: 12, fontWeight: 500, borderRadius: 8, padding: "6px 10px", letterSpacing: 0.8 }}>
            SAVE
          </motion.div>
          <motion.div style={{ position: "absolute", right: 20, top: 20, zIndex: 3, opacity: skipOpacity, background: DS.color.textInverse, color: DS.color.textPrimary, fontSize: 12, fontWeight: 500, borderRadius: 8, border: `1.5px solid ${DS.color.border}`, padding: "6px 10px", letterSpacing: 0.8 }}>
            SKIP
          </motion.div>
        </>
      )}

      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 224, background: DS.color.photoPlaceholder }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={restaurant.image}
        alt={restaurant.name}
        loading="lazy"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: 224,
          objectFit: "cover",
          objectPosition: "center",
        }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={imgImageGradientOverlay} style={{ position: "absolute", left: 0, top: 144, width: "100%", height: 80, objectFit: "cover", pointerEvents: "none" }} />

      <div style={{ position: "absolute", right: 16, top: 16, borderRadius: 8, background: DS.color.coral, padding: "6px 16px" }}>
        <p style={{ margin: 0, fontSize: DS.type.labelMd.fontSize, lineHeight: DS.type.labelMd.lineHeight, color: DS.color.textInverse, fontWeight: DS.type.labelMd.fontWeight, letterSpacing: DS.type.labelMd.letterSpacing }}>{restaurant.badge}</p>
      </div>
      <div style={{ position: "absolute", left: 16, top: 182, borderRadius: DS.radius.pill, background: restaurant.isOpen ? DS.color.openGreen : "#6B7280", padding: "5px 10px", opacity: 0.92 }}>
        <p style={{ margin: 0, fontSize: DS.type.labelMd.fontSize, lineHeight: DS.type.labelMd.lineHeight, color: DS.color.textInverse, fontWeight: 500 }}>● {restaurant.isOpen ? "Open now" : "Closed"}</p>
      </div>

      <div style={{ position: "absolute", left: 14, top: 230, width: 332, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          <div style={{ padding: "10px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ margin: 0, fontSize: DS.type.h1.fontSize, fontWeight: DS.type.h1.fontWeight, lineHeight: DS.type.h1.lineHeight, color: DS.color.textPrimary, letterSpacing: DS.type.h1.letterSpacing }}>{restaurant.name}</p>
              <p style={{ margin: 0, fontSize: DS.type.body.fontSize, lineHeight: DS.type.body.lineHeight, color: DS.color.textSecondary, fontWeight: 500 }}>{restaurant.cuisine}</p>
            </div>
            <motion.div
              role="img"
              aria-label="label bookmark"
              animate={{ y: [1, -1, 1], rotate: [-2, 1.5, -2] }}
              transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
              style={{
                fontSize: 22,
                lineHeight: 1,
                filter: "drop-shadow(0 1px 1px rgba(91,57,36,0.35))",
                transform: "translateY(1px)",
              }}
            >
              🏷️
            </motion.div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <p style={{ margin: 0, fontSize: DS.type.body.fontSize, lineHeight: "18px", fontWeight: DS.type.body.fontWeight, color: DS.color.textPrimary }}>★ {restaurant.rating}</p>
              <p style={{ margin: 0, fontSize: DS.type.bodySmall.fontSize, lineHeight: DS.type.bodySmall.lineHeight, color: DS.color.textTertiary, fontWeight: DS.type.bodySmall.fontWeight }}>({restaurant.reviews})</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src={imgEllipse} style={{ width: 4, height: 4 }} />
            <p style={{ margin: 0, fontSize: DS.type.body.fontSize, lineHeight: "18px", fontWeight: DS.type.body.fontWeight, color: DS.color.textSecondary }}>{restaurant.priceRange}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src={imgEllipse} style={{ width: 4, height: 4 }} />
            <p style={{ margin: 0, fontSize: DS.type.body.fontSize, lineHeight: "18px", fontWeight: DS.type.body.fontWeight, color: DS.color.textSecondary }}>{restaurant.distance}</p>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <p style={{ margin: 0, fontSize: DS.type.labelSm.fontSize, fontWeight: DS.type.labelSm.fontWeight, color: DS.color.textTertiary, letterSpacing: DS.type.labelSm.letterSpacing, lineHeight: DS.type.labelSm.lineHeight }}>YOUR NOTE</p>
            <textarea
              value={note}
              onChange={(event) => onNoteChange(restaurant.id, event.target.value)}
              placeholder="Worth trying for date night..."
              onPointerDown={(event) => event.stopPropagation()}
              style={{
                height: 72,
                width: "100%",
                boxSizing: "border-box",
                borderRadius: DS.radius.input,
                border: `1.5px solid ${DS.color.border}`,
                background: DS.color.mist,
                padding: "14px 14.5px",
                fontFamily: "inherit",
                fontSize: DS.type.body.fontSize,
                lineHeight: DS.type.body.lineHeight,
                fontWeight: 500,
                color: DS.color.textSecondary,
                resize: "none",
                outline: "none",
              }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <button type="button" onClick={() => onSwipe("left", restaurant)} style={{ border: `1.5px solid ${DS.color.border}`, borderRadius: DS.radius.btn, background: DS.color.mist, color: DS.color.textSecondary, fontSize: DS.type.labelLg.fontSize, lineHeight: DS.type.labelLg.lineHeight, fontWeight: DS.type.labelLg.fontWeight, padding: "12px 31px", cursor: "pointer", fontFamily: "inherit" }}>
              Skip
            </button>
            <button type="button" onClick={() => onSwipe("right", restaurant)} style={{ border: `0.7px solid ${DS.color.coralBorder}`, borderRadius: DS.radius.btn, background: DS.color.coral, color: DS.color.textInverse, fontSize: DS.type.labelLg.fontSize, lineHeight: DS.type.labelLg.lineHeight, fontWeight: DS.type.labelLg.fontWeight, padding: "14px 60px", boxShadow: DS.shadow.cta, cursor: "pointer", fontFamily: "inherit" }}>
              Save Place
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [cards, setCards] = useState(RESTAURANTS);
  const [savedCount, setSavedCount] = useState(0);
  const [notes, setNotes] = useState<Record<number, string>>({});

  const handleSwipe = (direction: "left" | "right", restaurant: Restaurant) => {
    if (direction === "right") setSavedCount((v) => v + 1);
    setCards((prev) => prev.filter((item) => item.id !== restaurant.id));
  };

  const reset = () => {
    setCards(RESTAURANTS);
    setSavedCount(0);
    setNotes({});
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
          fontFamily: DS.fontFamily,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at 50% 14%, #f7f7f9 0%, #ebeaf0 44%, #dbdae2 100%)",
        padding: "32px 20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 410,
          height: 864,
          borderRadius: 56,
          background: "linear-gradient(160deg, #535862 0%, #2a2d35 22%, #1b1d22 50%, #2d3139 76%, #555a64 100%)",
          boxShadow: "0 16px 36px rgba(0,0,0,0.16), 0 4px 12px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.22)",
          padding: 8,
          boxSizing: "border-box",
        }}
      >
        <div style={{ position: "absolute", left: -2, top: 174, width: 3, height: 62, borderRadius: 3, background: "linear-gradient(180deg, #808692 0%, #555b65 100%)" }} />
        <div style={{ position: "absolute", left: -2, top: 252, width: 3, height: 102, borderRadius: 3, background: "linear-gradient(180deg, #808692 0%, #4e545e 100%)" }} />
        <div style={{ position: "absolute", right: -2, top: 226, width: 3, height: 118, borderRadius: 3, background: "linear-gradient(180deg, #808692 0%, #4e545e 100%)" }} />
        <div
          style={{
            position: "absolute",
            top: 22,
            left: "50%",
            transform: "translateX(-50%)",
            width: 118,
            height: 31,
            background: "linear-gradient(180deg, #0c0c0f 0%, #15161a 100%)",
            borderRadius: 18,
            zIndex: 20,
            boxShadow: "inset 0 -1px 0 rgba(255,255,255,0.08), 0 1px 1px rgba(0,0,0,0.25)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            background: DS.color.bgScreen,
            overflow: "hidden",
            position: "relative",
            width: 390,
            height: 848,
            borderRadius: 48,
            margin: "0 auto",
            border: "1px solid rgba(255,255,255,0.18)",
            boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.35)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 390,
              height: 844,
              top: 4,
            }}
            data-node-id="855:5437"
            data-name="Tableclaw / Home Screen"
          >
            <div style={{ position: "absolute", background: DS.color.card, height: 566.1268920898438, left: 30, opacity: 0.45, borderRadius: 24, top: 156, width: 330 }} />
        <div
          style={{
            position: "absolute",
            left: 23,
            top: 48,
            width: 327,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 7, width: 122 }}>
            <p style={{ margin: 0, fontSize: DS.type.labelSm.fontSize, fontWeight: DS.type.labelSm.fontWeight, lineHeight: DS.type.labelSm.lineHeight, color: DS.color.textTertiary, letterSpacing: DS.type.labelSm.letterSpacing }}>
              DISCOVER
            </p>
            <p style={{ margin: 0, fontSize: DS.type.display.fontSize, fontWeight: DS.type.display.fontWeight, lineHeight: DS.type.display.lineHeight, color: DS.color.textPrimary, letterSpacing: DS.type.display.letterSpacing }}>
              Tableclaw
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Menu" src={imgIconoirMenu} style={{ width: 24, height: 24 }} />
        </div>

        <div style={{ position: "absolute", background: DS.color.card, height: 561.4026489257812, left: 17, opacity: 0.7, borderRadius: 24, top: 146, width: 355 }} />
        <div style={{ position: "absolute", inset: 0 }}>
          {cards.length === 0 ? (
            <div style={{ position: "absolute", left: 15, top: 137, width: 360, height: 541, borderRadius: DS.radius.card, background: DS.color.card, boxShadow: DS.shadow.shellCard, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: 28, boxSizing: "border-box" }}>
              <p style={{ margin: 0, fontSize: DS.type.h1.fontSize, fontWeight: DS.type.h1.fontWeight, lineHeight: DS.type.h1.lineHeight, color: DS.color.textPrimary, letterSpacing: DS.type.h1.letterSpacing }}>All done for now</p>
              <p style={{ margin: "10px 0 24px", fontSize: DS.type.body.fontSize, lineHeight: DS.type.body.lineHeight, fontWeight: DS.type.body.fontWeight, color: DS.color.textSecondary }}>You saved {savedCount} place{savedCount === 1 ? "" : "s"}.</p>
              <button type="button" onClick={reset} style={{ border: `0.7px solid ${DS.color.coralBorder}`, borderRadius: DS.radius.btn, background: DS.color.coral, color: DS.color.textInverse, fontSize: DS.type.labelLg.fontSize, lineHeight: DS.type.labelLg.lineHeight, fontWeight: DS.type.labelLg.fontWeight, padding: "14px 36px", boxShadow: DS.shadow.cta, cursor: "pointer", fontFamily: "inherit" }}>
                Start over
              </button>
            </div>
          ) : (
            cards.map((restaurant, index) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                stackIndex={index}
                totalCards={cards.length}
                isTop={index === cards.length - 1}
                note={notes[restaurant.id] ?? ""}
                onNoteChange={(restaurantId, value) => {
                  setNotes((prev) => ({ ...prev, [restaurantId]: value }));
                }}
                onSwipe={handleSwipe}
              />
            ))
          )}
        </div>

        <p style={{ position: "absolute", margin: 0, left: 85, top: 796, fontSize: DS.type.bodySmall.fontSize, lineHeight: DS.type.bodySmall.lineHeight, fontWeight: DS.type.bodySmall.fontWeight, color: DS.color.textTertiary }}>Swipe right to save  ·  Swipe left to skip</p>

        <div
          style={{
            position: "absolute",
            background: DS.color.card,
            height: 80,
            left: 0,
            boxShadow: DS.shadow.bottomNav,
            top: 764,
            width: 390,
          }}
        >
          <Compass size={20} weight="duotone" color={DS.color.textAccent} style={{ position: "absolute", left: 48, top: 18 }} />
          <p style={{ position: "absolute", margin: 0, left: 34.75, top: 44, fontSize: DS.type.labelMd.fontSize, lineHeight: DS.type.labelMd.lineHeight, color: DS.color.textAccent, fontWeight: DS.type.labelMd.fontWeight, letterSpacing: 0.1 }}>Discover</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={imgEllipse1} style={{ position: "absolute", left: 134.25, top: 8, width: 24, height: 4 }} />
          <BookmarkSimple size={20} weight="regular" color={DS.color.textTertiary} style={{ position: "absolute", left: 142, top: 18 }} />
          {savedCount > 0 && (
            <div
              style={{
                position: "absolute",
                left: 156,
                top: 12,
                minWidth: 16,
                height: 16,
                padding: "0 4px",
                borderRadius: 99,
                background: "#D92626",
                color: DS.color.textInverse,
                fontSize: 10,
                lineHeight: "16px",
                fontWeight: 500,
                textAlign: "center",
              }}
            >
              {savedCount}
            </div>
          )}
          <p style={{ position: "absolute", margin: 0, left: 136.25, top: 44, fontSize: DS.type.labelMd.fontSize, lineHeight: DS.type.labelMd.lineHeight, color: DS.color.textTertiary, fontWeight: 500, letterSpacing: 0.1 }}>Saved</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={imgEllipse1} style={{ position: "absolute", left: 231.75, top: 8, width: 24, height: 4 }} />
          <MapPin size={20} weight="regular" color={DS.color.textTertiary} style={{ position: "absolute", left: 239, top: 18 }} />
          <p style={{ position: "absolute", margin: 0, left: 237.75, top: 44, fontSize: DS.type.labelMd.fontSize, lineHeight: DS.type.labelMd.lineHeight, color: DS.color.textTertiary, fontWeight: 500, letterSpacing: 0.1 }}>Map</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={imgEllipse1} style={{ position: "absolute", left: 329.25, top: 8, width: 24, height: 4 }} />
          <UserCircle size={20} weight="regular" color={DS.color.textTertiary} style={{ position: "absolute", left: 334, top: 18 }} />
          <p style={{ position: "absolute", margin: 0, left: 327.25, top: 44, fontSize: DS.type.labelMd.fontSize, lineHeight: DS.type.labelMd.lineHeight, color: DS.color.textTertiary, fontWeight: 500, letterSpacing: 0.1 }}>Profile</p>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
}