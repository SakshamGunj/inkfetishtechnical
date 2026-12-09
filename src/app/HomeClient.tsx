'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import { HomeCherryEditorial } from '@/components/home/HomeCherryEditorial';

export default function HomeClient() {
  return (
    <div className="notebook-paper min-h-screen overflow-x-clip font-jakarta text-[#18181B] selection:bg-[#F5C531] selection:text-[#18181B]">
      <Navbar />

      <main>
        <HomeCherryEditorial />
      </main>
    </div>
  );
}
