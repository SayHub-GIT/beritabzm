"use client";

import { useState } from "react";
import BlurFade from "@/components/magicui/blur-fade";
import Link from "next/link";
import Image from "next/image";
import {
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconBrandYoutube,
  IconMapPin, // lokasi / alamat
  IconPhone, // telepon
  IconMail, // email
} from "@tabler/icons-react";
import { Divider } from "@nextui-org/react";

export default function BeritaSection() {
  const [activeTab, setActiveTab] = useState("terbaru");

  const beritaTerbaru = [
    {
      id: 1,
      title: "Launcing Website BEST",
      date: "Juli 17, 2025",
      image: "./carousel/main/pramuka.webp",
      views: 0,
      desc: "Website BEST resmi diluncurkan untuk meningkatkan akses informasi.",
    },
    {
      id: 2,
      title: "Happy Graduation",
      date: "Juli 17, 2025",
      image: "./carousel/main/pramuka.webp",
      views: 0,
      desc: "Acara kelulusan siswa SMK TI Bazma berlangsung meriah.",
    },
    {
      id: 3,
      title: "Showcase Robotik",
      date: "Juli 17, 2025",
      image: "./carousel/main/pramuka.webp",
      views: 0,
      desc: "Siswa memamerkan hasil karya robotik di ajang showcase tahunan.",
    },
  ];

  const beritaPopuler = [
    {
      id: 1,
      title: "Lomba IT Nasional",
      date: "Juni 20, 2025",
      image: "./carousel/main/pramuka.webp",
      views: 250,
      desc: "SMK TI Bazma meraih juara dalam lomba IT tingkat nasional.",
    },
    {
      id: 2,
      title: "Workshop AI",
      date: "Mei 15, 2025",
      image: "./carousel/main/pramuka.webp",
      views: 180,
      desc: "Workshop AI diikuti oleh siswa dan guru dengan antusias.",
    },
    {
      id: 3,
      title: "Juara Hackathon",
      date: "April 10, 2025",
      image: "./carousel/main/pramuka.webp",
      views: 300,
      desc: "Tim SMK TI Bazma memenangkan hackathon dengan inovasi aplikasi.",
    },
  ];

  const data = activeTab === "terbaru" ? beritaTerbaru : beritaPopuler;

  return (
    <section className="w-screen mx-auto bg-berita">
      {/* Banner */}
      <Banner imgSrc="/banner.avif" heading="Berita" />

      {/* Konten Berita */}
      <div className="mx-auto my-[20px] w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-16 py-12">
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900">
            Berita SMK TI Bazma
          </h2>
          <p className="text-gray-600">
            Ikuti terus informasi dan berita-berita terbaru tentang SMK TI Bazma
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-end mb-6 space-x-6 text-gray-500 font-medium text-lg">
          <button
            className={`relative ${
              activeTab === "terpopuler" ? "text-blue" : ""
            }`}
            onClick={() => setActiveTab("terpopuler")}
          >
            Terpopuler
            {activeTab === "terpopuler" && (
              <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue rounded"></span>
            )}
          </button>
          <button
            className={`relative ${activeTab === "terbaru" ? "text-blue" : ""}`}
            onClick={() => setActiveTab("terbaru")}
          >
            Terbaru
            {activeTab === "terbaru" && (
              <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue rounded"></span>
            )}
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl shadow-sm border border-black overflow-hidden bg-white"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[70%] object-cover"
              />
              <div className="p-6 bg-white rounded-t-2xl -mt-4 relative z-10">
                <p className="text-sm text-black font-medium">
                  Terbaru / {item.date}
                </p>
                <h3 className="text-lg font-semibold text-blue">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mt-2 line-clamp-1">
                  {item.desc}
                </p>
                <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                  <a href={`/berita/${item.id}`} className="text-black">
                    Selengkapnya ›
                  </a>
                  <span>{item.views} dilihat</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </section>
  );
}

/* Banner Component */
function Banner({ imgSrc, heading }: { imgSrc: string; heading: string }) {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center">
      {/* Background */}
      <img
        src={imgSrc}
        alt={heading}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      {/* Text */}
      <div className="relative z-10 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold">{heading}</h1>
        <div className="w-16 h-[3px] bg-white mx-auto mt-3 rounded-full"></div>
      </div>
    </div>
  );
}

/* Footer Component */
function Footer() {
  return (
    <footer className="w-full text-white py-12 bg-blue pb-5">
      <BlurFade delay={0.25 * 2} inView>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-4 md:mb-0">
              <Image
                src="/logo.webp"
                width={150}
                height={100}
                alt="Logo"
                loading="lazy"
              />
              <h1 className="text-lg font-bold mb-3 mt-2">
                ENERGI MASA DEPAN INDONESIA
              </h1>
              <ul className="flex flex-col gap-1">
                <li className="flex gap-2 items-center">
                  <IconMapPin size={18} /> Jl. Raya Cikampak Cicadas
                </li>
                <li className="flex gap-2 items-center">
                  <IconPhone size={18} /> +62 821 2183 1439
                </li>
                <li className="flex gap-2 items-center">
                  <IconMail size={18} /> smktibazma@gmail.com
                </li>
              </ul>
            </div>

            <div className="mb-4 md:mb-0 flex space-x-12">
              <div>
                <h2 className="text-lg font-semibold mb-3">Beranda</h2>
                <ul className="flex flex-col gap-3">
                  <li>
                    <Link href="/about">Profil</Link>
                  </li>
                  <li>
                    <Link href="/partner">Sambutan</Link>
                  </li>
                  <li>
                    <Link href="/service">Program</Link>
                  </li>
                  <li>
                    <Link href="/service">Kontak</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-3">Sekolah</h2>
                <ul className="flex flex-col gap-3">
                  <li>
                    <Link href="#">Sejarah</Link>
                  </li>
                  <li>
                    <Link href="#">Fasilitas</Link>
                  </li>
                  <li>
                    <Link href="#">Struktur</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-3">Asrama</h2>
                <ul className="flex flex-col gap-3">
                  <li>
                    <Link href="#">Sambutan</Link>
                  </li>
                  <li>
                    <Link href="#">Program</Link>
                  </li>
                  <li>
                    <Link href="#">Struktur</Link>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-semibold mb-3">Tim Pengembang</h2>
                <ul className="flex flex-col gap-3">
                  <li>
                    <Link href="#">Ristina Eka Salsabila, S.Kom</Link>
                  </li>
                  <li>
                    <Link href="#">Nur Yusuf Ferdiansyah</Link>
                  </li>
                  <li>
                    <Link href="#">Muhammad Iqbal Asqalani</Link>
                  </li>
                  <li>
                    <Link href="#">Muhammad Sayyid Husein Al-Karim</Link>
                  </li>
                  <li>
                    <Link href="#">Ahmda Royhan</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <Divider className="my-4 bg-white" />
          <div className="mt-6 text-center flex justify-between">
            <p className="text-sm">
              &copy; {new Date().getFullYear()} SMK TI BAZMA. All rights
              reserved.
            </p>
            <div className="flex gap-3">
              <Link href="#">
                <IconBrandWhatsapp />
              </Link>
              <Link href="https://www.instagram.com/smktibazma" target="_blank">
                <IconBrandInstagram />
              </Link>
              <Link href="#">
                <IconBrandYoutube />
              </Link>
            </div>
          </div>
        </div>
      </BlurFade>
    </footer>
  );
}
  