export default function BannerIluminacion() {
  return (
    <section className="w-full">
      <div className="relative max-w-[1400px] mx-auto">
        {/* Sustituye esta imagen por una tuya en /public/banner.jpg */}
        <img
          src="/banner.jpg"
          alt="Mueble con iluminación integrada"
          className="w-full h-[360px] md:h-[420px] object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 max-w-md">
          <h3 className="text-3xl md:text-4xl font-semibold text-[#efe7b8] drop-shadow">
            Muebles a medida,<br />iluminación integrada
          </h3>
          <p className="mt-3 text-sm text-white/80">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapien, est felis,
            sagittis viverra nulla.
          </p>
        </div>
      </div>
    </section>
  );
}
