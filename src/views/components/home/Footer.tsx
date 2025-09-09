import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f5f6fa] text-[#2a3990] pt-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-10 px-6 pb-10">
        <div className="md:col-span-2 space-y-8">
          <div>
            <h4 className="text-lg font-bold mb-2">rumahKita</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to="/">Beranda</Link>
              </li>
              <li>
                <Link to="/maps">Peta</Link>
              </li>
              <li>
                <Link to="/artikel">Artikel</Link>
              </li>
              <li>
                <Link to="/support">Dokumentasi</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-2">Sosial</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <a
                  href="https://instagram.com/sapa.rumahkita"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/TOkegas11084"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-2">Kritik dan Saran</h4>
            <p className="text-sm">sapa.rumahkita@gmail.com</p>
          </div>
        </div>

        <div className="md:col-span-2 lg:col-span-3 flex flex-col md:flex-row md:justify-end items-center md:items-start gap-4">
          <div className="flex-shrink-0">
            <img
              src="/images/oke-gas.png"
              alt="Logo OkeGas"
              className="w-20 md:w-24 object-contain"
            />
          </div>

          <div className="flex items-center gap-3">
            <img
              src="/images/icon-web.png"
              alt="Logo rumahKita"
              className="w-20 md:w-24 object-contain"
            />
            <p className="font-bold text-[#2a3990] text-lg md:text-xl leading-tight text-left">
              rumah <br /> Kita
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#e5e8f4] text-[#2a3990]/70 text-xs text-right px-6 py-3 w-full">
        © 2025 OkeGas
      </div>
    </footer>
  );
};

export default Footer;
