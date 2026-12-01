"use client";
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useEffect } from "react";
// import WeatherApp_Img from '../public/assets/projects/weatherapp.jpg';
// import BlogPost_IMG from '../public/assets/projects/blogpost.jpg';
// import BillSplitter_IMG from '../public/assets/projects/billsplitter.jpg';
// import EcommerceDashboard_IMG from '../public/assets/projects/ecommercedashboard.jpg';
import WIP_IMG from '../public/assets/projects/wip.png';
import AOS from "aos";
import "aos/dist/aos.css";

const Projects = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div
      data-aos="fade-up-left"
      id='projects'
      className='w-full'>
      <div className='max-w-[1240px] mx-auto px-2 py-16'>
        <p className='text-xl tracking-widest uppercase text-[#00bfff]'>
          Projects
        </p>
        <h2 className='py-4 text-gray-400'>What I&apos;ve Built</h2>
        <div className='grid md:grid-cols-2 gap-8'>
          <div className='relative flex items-center justify-center h-auto w-full p-4 shadow-lg shadow-gray-100 hover:shadow-[#00bfff] rounded-xl group hover:bg-[#111111] hover:scale-105 ease-in duration-200'>
            <Image
              className='rounded-xl group-hover:opacity-10'
              src={WIP_IMG}
              alt='/'
            />
            <div className='hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
              <h3 className='text-2xl text-gray-100 tracking-wider text-center'>
                Work In Progress
              </h3>
              <p className='pb-4 pt-2 text-gray-100 text-center'>
                React, TailwindCSS
              </p>
              <div className='flex justify-center gap-8'>
                <Link href='https://www.isaaclal.dev/'>
                  <p className='cursor-pointer rounded-xl border border-gray-300 bg-[#111111] px-6 py-3 text-center text-lg font-bold text-gray-100 ease-in duration-300 hover:scale-105 hover:bg-[#00bfff] hover:text-[#111111]'>
                    Demo
                  </p>
                </Link>
                <Link href='https://www.isaaclal.dev/'>
                  <p className='cursor-pointer rounded-xl border border-gray-300 bg-[#111111] px-6 py-3 text-center text-lg font-bold text-gray-100 ease-in duration-300 hover:scale-105 hover:bg-[#00bfff] hover:text-[#111111]'>
                    Code
                  </p>
                </Link>
              </div>
            </div>
          </div>
          <div className='relative flex items-center justify-center h-auto w-full p-4 shadow-lg shadow-gray-100 hover:shadow-[#00bfff] rounded-xl group hover:bg-[#111111] hover:scale-105 ease-in duration-200'>
            <Image
              className='rounded-xl group-hover:opacity-10'
              src={WIP_IMG}
              alt='/'
            />
            <div className='hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
              <h3 className='text-2xl text-gray-100 tracking-wider text-center'>
                Work In Progress
              </h3>
              <p className='pb-4 pt-2 text-gray-100 text-center'>
                React, TailwindCSS
              </p>
              <div className='flex justify-center gap-8'>
                <Link href='https://www.isaaclal.dev/'>
                  <p className='cursor-pointer rounded-xl border border-gray-300 bg-[#111111] px-6 py-3 text-center text-lg font-bold text-gray-100 ease-in duration-300 hover:scale-105 hover:bg-[#00bfff] hover:text-[#111111]'>
                    Demo
                  </p>
                </Link>
                <Link href='https://www.isaaclal.dev/'>
                  <p className='cursor-pointer rounded-xl border border-gray-300 bg-[#111111] px-6 py-3 text-center text-lg font-bold text-gray-100 ease-in duration-300 hover:scale-105 hover:bg-[#00bfff] hover:text-[#111111]'>
                    Code
                  </p>
                </Link>
              </div>
            </div>
          </div>
          <div className='relative flex items-center justify-center h-auto w-full p-4 shadow-lg shadow-gray-100 hover:shadow-[#00bfff] rounded-xl group hover:bg-[#111111] hover:scale-105 ease-in duration-200'>
            <Image
              className='rounded-xl group-hover:opacity-10'
              src={WIP_IMG}
              alt='/'
            />
            <div className='hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
              <h3 className='text-2xl text-gray-100 tracking-wider text-center'>
                Work In Progress
              </h3>
              <p className='pb-4 pt-2 text-gray-100 text-center'>
                React, TailwindCSS
              </p>
              <div className='flex justify-center gap-8'>
                <Link href='https://www.isaaclal.dev/'>
                  <p className='cursor-pointer rounded-xl border border-gray-300 bg-[#111111] px-6 py-3 text-center text-lg font-bold text-gray-100 ease-in duration-300 hover:scale-105 hover:bg-[#00bfff] hover:text-[#111111]'>
                    Demo
                  </p>
                </Link>
                <Link href='https://www.isaaclal.dev/'>
                  <p className='cursor-pointer rounded-xl border border-gray-300 bg-[#111111] px-6 py-3 text-center text-lg font-bold text-gray-100 ease-in duration-300 hover:scale-105 hover:bg-[#00bfff] hover:text-[#111111]'>
                    Code
                  </p>
                </Link>
              </div>
            </div>
          </div>
          <div className='relative flex items-center justify-center h-auto w-full p-4 shadow-lg shadow-gray-100 hover:shadow-[#00bfff] rounded-xl group hover:bg-[#111111] hover:scale-105 ease-in duration-200'>
            <Image
              className='rounded-xl group-hover:opacity-10'
              src={WIP_IMG}
              alt='/'
            />
            <div className='hidden group-hover:block absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
              <h3 className='text-2xl text-gray-100 tracking-wider text-center'>
                Work In Progress
              </h3>
              <p className='pb-4 pt-2 text-gray-100 text-center'>
                React, TailwindCSS
              </p>
              <div className='flex justify-center gap-8'>
                <Link href='https://www.isaaclal.dev/'>
                  <p className='cursor-pointer rounded-xl border border-gray-300 bg-[#111111] px-6 py-3 text-center text-lg font-bold text-gray-100 ease-in duration-300 hover:scale-105 hover:bg-[#00bfff] hover:text-[#111111]'>
                    Demo
                  </p>
                </Link>
                <Link href='https://www.isaaclal.dev/'>
                  <p className='cursor-pointer rounded-xl border border-gray-300 bg-[#111111] px-6 py-3 text-center text-lg font-bold text-gray-100 ease-in duration-300 hover:scale-105 hover:bg-[#00bfff] hover:text-[#111111]'>
                    Code
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;