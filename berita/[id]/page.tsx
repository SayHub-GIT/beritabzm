"use client";
import React, { useState } from "react";
import {
  Navbar as NextUINavbar,
  NavbarContent,
  NavbarBrand,
  NavbarItem,
} from "@nextui-org/navbar";
import {
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconBrandYoutube,
  IconMapPin, // lokasi / alamat
  IconPhone, // telepon
  IconMail, // email
} from "@tabler/icons-react";
import { Button, Divider, Image, Link } from "@nextui-org/react";
import NextLink from "next/link";

import clsx from "clsx";
import { Logo } from "@/components/icons";
import { siteConfig } from "@/config/site";
import { CoolMode } from "@/components/magicui/cool-mode";
import BlurFade from "@/components/magicui/blur-fade";

// =====================
// NAVBAR STATIS BERITA
// =====================
export const NavbarBerita = () => {
  return (
    <NextUINavbar
      maxWidth="2xl"
      className="bg-white text-black shadow-md z-50 justify-around"
    >
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <NextLink className="flex justify-start items-center gap-1" href="/">
            <Logo />
            <p className="text-bold text-xl text-black">SMK TI BAZMA</p>
          </NextLink>
        </NavbarBrand>
      </NavbarContent>

      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full items-center"
        justify="end"
      >
        <ul className="hidden lg:flex gap-5 items-center ml-2">
          {siteConfig.navItems.map((item) => (
            <NavbarItem key={item.href}>
              <NextLink
                className={clsx(
                  "text-md font-semibold",
                  "text-black hover:text-blue-600"
                )}
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
          <NavbarItem className="hidden lg:flex">
            <CoolMode>
              <Button
                isExternal
                target="_self"
                as={Link}
                className="text-sm font-semibold p-0  text-black"
                href="/ppdb"
                variant="flat"
              >
                Portofolio
              </Button>
            </CoolMode>
          </NavbarItem>
          <NavbarItem className="hidden lg:flex">
            <CoolMode>
              <Button
                isExternal
                target="_self"
                as={Link}
                className="text-sm font-semibold p-0 bg-transparent text-black"
                href="/ppdb"
                variant="flat"
              >
                PPDB
              </Button>
            </CoolMode>
          </NavbarItem>
        </ul>
      </NavbarContent>
    </NextUINavbar>
  );
};

// =====================
// PAGE DETAIL BERITA
// =====================
export default function DetailBeritaPage() {
  const [showFull, setShowFull] = useState(false);
  const [activeTab, setActiveTab] = useState("terbaru");

  const data = [
    {
      id: 1,
      title: "Kegiatan MPLS 2025",
      date: "20 Juli 2025",
      desc: "Masa Pengenalan Lingkungan Sekolah berjalan lancar...",
      image: "/images/berita1.png",
      views: "120x",
    },
    {
      id: 2,
      title: "Guru Tamu Industri",
      date: "15 Juli 2025",
      desc: "Kunjungan praktisi industri memberikan pengalaman baru...",
      image: "/images/berita2.png",
      views: "89x",
    },
    {
      id: 3,
      title: "Prestasi Siswa LKS",
      date: "10 Juli 2025",
      desc: "Siswa berhasil meraih juara dalam lomba kompetensi siswa...",
      image: "/images/berita3.png",
      views: "150x",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar Statis */}
      <NavbarBerita />

      {/* Tombol kembali */}
      <div className="max-w-[1200px] mx-auto px-4 mt-6">
        <Button
          onClick={() => (window.location.href = "/berita")}
          className="bg-blue-900 text-white px-6"
        >
          Kembali
        </Button>
      </div>

      {/* Detail Berita */}
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Gambar */}
          <img
            src="/images/10.png"
            alt="Throwback UKK SIJA 2025"
            className="w-full rounded-xl shadow-md"
          />
          {/* Konten */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
              Throwback UKK SIJA 2025
            </h1>
            <p className="text-gray-600 text-sm mb-1">28 Juli, 2025</p>
            <p className="text-gray-500 text-sm mb-4">10 kali dilihat</p>

            {/* Ringkasan */}
            <p className="text-gray-800 leading-relaxed mb-4">
              Siswa kelas 13 SMK TI BAZMA berhasil menuntaskan Uji Kompetensi
              Keahlian (UKK) Klaster 2 dengan hasil KOMPETEN...
            </p>

            {/* Tombol Baca Selengkapnya */}
            {!showFull ? (
              <Button
                onClick={() => setShowFull(true)}
                className="w-full bg-blue-600 text-white"
              >
                Baca Selengkapnya
              </Button>
            ) : (
              <>
                <p className="text-gray-800 leading-relaxed mb-4">
                  Klaster 2 UKK ini bukanlah ujian yang mudah. Siswa diuji
                  kemampuan teknisnya secara menyeluruh... (isi panjang dummy)
                </p>
                <Button
                  onClick={() => setShowFull(false)}
                  className="w-full bg-red-600 text-white"
                >
                  Tutup
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Section Berita Lainnya */}
      <div className="mx-auto my-[20px] w-full max-w-[1600px] px-4 sm:px-6 md:px-8 lg:px-16 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-900">
            Berita SMK TI Bazma
          </h2>
          <p className="text-gray-600">
            Ikuti terus informasi dan berita-berita terbaru tentang SMK TI Bazma
          </p>
        </div>
        <div className="flex justify-end mb-6 space-x-6 text-gray-500 font-medium text-lg">
          <button
            className={activeTab === "terpopuler" ? "text-blue-600" : ""}
            onClick={() => setActiveTab("terpopuler")}
          >
            Terpopuler
          </button>
          <button
            className={activeTab === "terbaru" ? "text-blue-600" : ""}
            onClick={() => setActiveTab("terbaru")}
          >
            Terbaru
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl shadow-sm border border-black overflow-hidden bg-white"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[200px] object-cover"
              />
              <div className="p-6 bg-white rounded-t-2xl -mt-4 relative z-10">
                <p className="text-sm text-black font-medium">
                  Terbaru / {item.date}
                </p>
                <h3 className="text-lg font-semibold text-blue-600">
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
                <Link
                  href="https://www.instagram.com/smktibazma"
                  target="_blank"
                >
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
    </div>
  );
}
