import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ProductDetail from "./ProductDetail";
import myriadAudio from "@/assets/myriad.mp3.asset.json";
import protectAudio from "@/assets/protect.mp3.asset.json";
import { storefrontApiRequest } from "@/lib/shopify";

vi.mock("@/lib/shopify", () => ({ PRODUCT_BY_HANDLE_QUERY: "", storefrontApiRequest: vi.fn() }));
vi.mock("@/components/Navbar", () => ({ Navbar: () => null }));
vi.mock("@/components/Footer", () => ({ Footer: () => null }));
vi.mock("@/components/Seo", () => ({ Seo: () => null }));
vi.mock("@/components/AudioPlayer", () => ({
  AudioPlayer: ({ src, label }: { src: string; label: string }) => <audio aria-label={label} src={src} />,
}));
vi.mock("@/stores/cartStore", () => ({ useCartStore: (selector: (state: unknown) => unknown) => selector({ addItem: vi.fn(), isLoading: false }) }));

afterEach(cleanup);

async function showProduct(title: string, handle: string) {
  vi.mocked(storefrontApiRequest).mockResolvedValue({ data: { product: {
    title, handle, description: "", priceRange: { minVariantPrice: { amount: "0", currencyCode: "USD" } },
    images: { edges: [] }, variants: { edges: [] },
  } } });
  render(<MemoryRouter><ProductDetail /></MemoryRouter>);
  await screen.findByRole("heading", { name: title });
}

describe("MYRIAD preview assignment", () => {
  it("shows only the uploaded MYRIAD preview for the named YEAT beat", async () => {
    await showProduct("YEAT TYPE BEAT: MYRIAD (148BPM GMINOR)", "yeat-type-beat-myriad-148bpm-gminor");
    const players = screen.getAllByLabelText("PREVIEW - TAGGED");
    expect(players).toHaveLength(1);
    expect(players[0]).toHaveAttribute("src", myriadAudio.url);
  });

  it("keeps PROTECT on its own preview instead of MYRIAD", async () => {
    await showProduct("protect type beat: i guess (152bpm Aminor)", "protect-type-beat-i-guess-152bpm-aminor");
    const players = screen.getAllByLabelText("PREVIEW - TAGGED");
    expect(players).toHaveLength(1);
    expect(players[0]).toHaveAttribute("src", protectAudio.url);
  });
});