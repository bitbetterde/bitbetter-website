import type React from 'react'
import type { CollectionEntry } from 'astro:content'
import { Avatar, SectionMark } from '@components'
import FediverseLink from './FediverseLink'
import BbBracket from '@assets/bb_bracket.svg?react'

interface WhoWeAreSectionProps {
  // Shown next to each other, in the given order
  authors: CollectionEntry<'authors'>[]
}

const WhoWeAreSection: React.FC<WhoWeAreSectionProps> = ({ authors }) => {
  return (
    <>
      <div id={'whoweare'} className={'text-black lg:col-span-3 lg:col-start-2'}>
        <SectionMark
          title={'Das sind wir'}
          className='mb-4 lg:mb-0'
          classNameLine={'bg-black/75'}
          classNameText={'opacity-75'}
        />
      </div>
      <div className={'text-bb-grey-500 flex-[2.58] mt-6 md:mt-0 lg:col-span-8 z-20'}>
        <div className={'grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12'}>
          {authors.map((author) => {
            const { firstName, lastName, image, description, fediverse } = author.data
            return (
              <div key={author.id}>
                <Avatar image={image.src} alt={image.alt} />
                <p className={'mt-5 text-base xl:text-lg'}>
                  <b>{firstName + ' ' + lastName}</b>
                  <FediverseLink handle={fediverse} name={firstName} /> {description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
      <BbBracket className='text-bb-grey-200 absolute w-56 md:w-72 -bottom-40 md:-bottom-16 md:left-0 -left-12 z-10' />
    </>
  )
}

export default WhoWeAreSection
