"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Minus, Plus, Rotate3D, ShoppingBag, X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { StoreFilm } from "./StoreFilm";
import "./demo.css";

const colors = [
  { name: "Midnight", ink: "#125078", paper: "#bbddef" },
  { name: "Beach", ink: "#b38789", paper: "#ffdbb8" },
  { name: "Street", ink: "#201d22", paper: "#c1bafb" },
];
const sizes = [39, 40, 41, 42, 43, 44];
const poster = (color: number) => "/images/commerce/shoe-" + color + ".webp";
type Scene = Awaited<ReturnType<typeof import("./shoeScene").createShoe>>;

function Turntable({ color }: { color: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const [angle, turn] = useState(0);
  const [scene, setScene] = useState<Scene | null>(null);
  const [unavailable, fallback] = useState(false);
  const [requested, requestModel] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!requested && window.matchMedia("(max-width: 960px), (prefers-reduced-motion: reduce)").matches) return;
    const node = canvas.current!;
    let disposed = false;
    let viewer: Scene | undefined;
    const lost = () => fallback(true);
    node.addEventListener("webglcontextlost", lost);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setLoading(true);
      import("./shoeScene").then(module => module.createShoe(node)).then(result => {
        if (disposed) return result.dispose();
        viewer = result;
        setScene(result);
      }).catch(() => { if (!disposed) lost(); });
    }, { rootMargin: "300px" });
    observer.observe(node);
    return () => {
      disposed = true;
      observer.disconnect();
      node.removeEventListener("webglcontextlost", lost);
      viewer?.dispose();
    };
  }, [requested]);

  useEffect(() => { scene?.update(angle, color); }, [angle, color, scene]);
  const ready = scene && !unavailable;
  return (
    <div className="shoe-stage">
      {!ready && <Image src={poster(color)} alt={colors[color].name + " sneaker"} fill unoptimized loading="eager" fetchPriority="high" />}
      {!ready && <div className="shoe-turn" aria-live="polite">
        {unavailable ? "3D unavailable. Choose a colour to see the photo." :
          <button type="button" className="shoe-load" disabled={requested || loading} onClick={() => requestModel(true)}>
            <Rotate3D size={17} /> {requested || loading ? "Loading 3D…" : "View in 3D"}
          </button>}
      </div>}
      <canvas ref={canvas} aria-label={colors[color].name + " sneaker, drag to rotate or use the arrow buttons"}
        style={{ opacity: ready ? 1 : 0 }}
        onPointerDown={event => {
          if (!ready || !event.isPrimary) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, angle };
        }}
        onLostPointerCapture={() => { drag.current = null; }}
        onPointerMove={event => {
          if (event.isPrimary && drag.current) {
            turn(drag.current.angle + (event.clientX - drag.current.x) * 360 / event.currentTarget.clientWidth);
          }
        }} />
      {ready && <div className="shoe-turn">
        <button aria-label="Rotate left" onClick={() => turn(angle - 45)}><ArrowLeft size={17} /></button>
        <Rotate3D size={18} /> Drag to rotate
        <button aria-label="Rotate right" onClick={() => turn(angle + 45)}><ArrowRight size={17} /></button>
      </div>}
    </div>
  );
}

type Item = { color: number; size: number; quantity: number };

function combine(items: Item[], next: Item) {
  const match = items.find(item => item.color === next.color && item.size === next.size);
  return match
    ? items.map(item => item === match ? { ...item, quantity: item.quantity + next.quantity } : item)
    : [...items, next];
}

export function StoreDemo({ showFilm }: { showFilm: boolean }) {
  const [film, setFilm] = useState(showFilm);
  const [color, setColor] = useState(2);
  const [size, setSize] = useState(41);
  const [cart, setCart] = useState<Item[]>([]);
  const { currency } = useLocale();
  const price = (units: number) => currency === "AED" ? "AED " + units * 440 : "$" + units * 120;
  const bag = useRef<HTMLDialogElement>(null);
  const count = cart.reduce((n, item) => n + item.quantity, 0);

  function adjust(item: Item, change: number) {
    setCart(cart.map(row => row === item ? { ...row, quantity: row.quantity + change } : row)
      .filter(row => row.quantity > 0));
  }

  return (
    <div className="store-demo" dir="ltr">
      {film ? <StoreFilm /> : (
        <div className="shoe-card" style={{ backgroundColor: colors[color].paper }}>
          <div className="shoe-bar">
            <strong>Urban Noise <small>Demo store</small></strong>
            <button aria-label={"Open demo cart, " + count + " items"} onClick={() => bag.current?.showModal()}>
              <ShoppingBag size={17} /> {count}
            </button>
          </div>
          <Turntable color={color} />
          <div className="shoe-options">
            <div className="shoe-row">
              <div><strong>Studio Runner</strong><span>{price(1)} · {colors[color].name}</span></div>
              <div role="group" aria-label="Shoe color" className="shoe-swatches">
                {colors.map((variant, i) => <button key={variant.name} aria-label={variant.name}
                  title={variant.name} aria-pressed={color === i} onClick={() => setColor(i)}>
                  <span style={{ backgroundColor: variant.ink }}>{i === color && <Check size={16} color={i === 1 ? "#171624" : "white"} />}</span>
                </button>)}
              </div>
            </div>
            <div className="shoe-sizes" role="group" aria-label="EU size">
              EU
              {sizes.map(n => <button key={n} aria-label={"EU " + n} aria-pressed={n === size}
                onClick={() => setSize(n)}>{n}</button>)}
            </div>
            <button className="shoe-action" onClick={() => {
              setCart(combine(cart, { color, size, quantity: 1 }));
              bag.current?.showModal();
            }}>Add to cart <Plus size={18} /></button>
          </div>
          <dialog ref={bag} className="demo-bag" data-lenis-prevent aria-label="Demo cart"
            onClick={event => { if (event.target === bag.current) bag.current.close(); }}>
            <div>
              <div className="shoe-row"><strong>Demo cart ({count})</strong>
                <button aria-label="Close cart" onClick={() => bag.current?.close()}><X size={22} /></button>
              </div>
              {cart.map(item => (
                <div className="bag-item" key={item.color + "-" + item.size}>
                  <Image width={104} height={80} unoptimized src={poster(item.color)} alt="" />
                  <div>
                    <b>Studio Runner</b> · {colors[item.color].name}
                    <div className="shoe-row">
                      <select aria-label="Change size" value={item.size} onChange={event => {
                        setCart(combine(cart.filter(row => row !== item), { ...item, size: Number(event.target.value) }));
                      }}>
                        {sizes.map(n => <option key={n} value={n}>EU {n}</option>)}
                      </select>
                      <button onClick={() => adjust(item, -item.quantity)}>Remove</button>
                    </div>
                    <div className="shoe-row">
                      <div className="bag-quantity">
                        <button aria-label="Decrease quantity" onClick={() => adjust(item, -1)}><Minus size={15} /></button>
                        {item.quantity}
                        <button aria-label="Increase quantity" onClick={() => adjust(item, 1)}><Plus size={15} /></button>
                      </div>
                      <b>{price(item.quantity)}</b>
                    </div>
                  </div>
                </div>
              ))}
              <span aria-live="polite">{count ? "Free delivery in 3 to 5 days" : "Your demo cart is empty."}</span>
              <div className="shoe-row"><b>Total</b><strong>{price(count)}</strong></div>
              <button className="shoe-action" onClick={() => bag.current?.close()}>Back to demo</button>
              <a href="#request" onClick={() => bag.current?.close()}>Discuss your Shopify store</a>
            </div>
          </dialog>
        </div>
      )}
      <div className="demo-switch">
        <button aria-pressed={!film} onClick={() => setFilm(false)}>3D product</button>
        <button aria-pressed={film} onClick={() => setFilm(true)}>Mobile video</button>
        {!film && <small><a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe">Shoe © Shopify 2021</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Compressed</small>}
      </div>
    </div>
  );
}
