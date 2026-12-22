import { TagHujan } from "./tag-hujan";
import { VideoHero } from "./video-hero";
import { RakMatkul } from "./rak-matkul";

/**
 * Hero beranda ala paulfey.me/work: adegan video layar penuh,
 * tag "Putar hujan" menempel di adegan (padanan "Play the shop"), dan rak mata kuliah di bawah.
 */
export function Hero() {
  return (
    <section className="relative isolate h-[100svh] min-h-[600px] overflow-hidden bg-malam">
      <h1 className="sr-only">
        Camat (catatan mata kuliah): catatan kuliah satu angkatan, dirapikan per mata kuliah dan per pertemuan
      </h1>

      <VideoHero src="/video/hero-belajar.mp4" poster="/video/hero-belajar-poster.webp" />

      {/* bayangan tipis di belakang rak supaya sampul terasa berdiri di depan adegan */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-[linear-gradient(0deg,rgb(14_22_38/0.55),transparent)]"
      />

      <TagHujan />

      <RakMatkul />
    </section>
  );
}
