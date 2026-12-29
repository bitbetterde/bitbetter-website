import type React from 'react'
import { LinkButton, SectionMark } from '@components'
import BbBracket from '@assets/bb_bracket_border.svg?react'

export interface Service {
  title: string
  claim: string
  text: string
  href: string
  linkCaption: string
}

interface ServicesSectionProps {
  // The first service is the main one and gets the full width
  services: Service[]
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ services }) => {
  return (
    <>
      <div className='xl:col-span-3 xl:col-start-2 pt-16 pb-8 xl:pt-32 xl:pb-20 px-5 xl:px-0'>
        <SectionMark title='Leistungen' classNameLine='bg-black/75' classNameText='opacity-75' />
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 xl:col-span-8 px-5 xl:px-0 xl:pt-28 pb-16 md:pb-28 z-10'>
        {services.map(({ title, claim, text, href, linkCaption }, i) => {
          const main = i === 0
          return (
            <div
              key={title}
              className={`flex flex-col p-8 ${
                main ? 'lg:col-span-2 bg-black text-white' : 'bg-bb-grey-200 text-black'
              }`}
            >
              <h3 className='text-base md:text-xl'>{title}</h3>
              <p
                className={`text-2xl md:text-bb-3xl font-grotesk font-medium mt-4 ${main ? 'md:mt-16' : 'md:mt-10'}`}
              >
                {claim}
              </p>
              <p className={`text-base md:text-xl opacity-75 mt-4 mb-8 ${main ? 'max-w-2xl' : ''}`}>
                {text}
              </p>
              <LinkButton
                className='mt-auto'
                caption={linkCaption}
                href={href}
                variant={main ? 'white' : 'dark'}
              />
            </div>
          )
        })}
      </div>
      <BbBracket
        data-parallax-speed='0.15'
        className='text-bb-grey-200 -scale-x-140 scale-y-140 absolute w-72 top-[calc(50%-200px)] -left-8 hidden 2xl:block will-change-transform'
      />
    </>
  )
}

export default ServicesSection
