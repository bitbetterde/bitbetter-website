import type React from 'react'
import { SectionMark } from '@components'
import StepList from './StepList'

const steps = [
  {
    title: 'Rechnung kommt an',
    text: 'Wie gewohnt per E-Mail, als PDF oder als E-Rechnung.',
  },
  {
    title: 'Ablage in Paperless',
    text: 'E-Mails und Anhänge werden automatisch in Paperless-ngx übertragen und sind dort durchsuchbar.',
  },
  {
    title: 'Prüfen und freigeben',
    text: 'Auf Wunsch schaut ein Mensch darauf, bevor es weitergeht.',
  },
  {
    title: 'Weiter in die Buchhaltung',
    text: 'Die Rechnung wird automatisch übergeben, zum Beispiel an DATEV.',
  },
]

const ExampleSection: React.FC = () => {
  return (
    <>
      <div className='text-white lg:col-span-3 lg:col-start-2'>
        <SectionMark
          title='Aus der Praxis'
          className='mb-4 lg:mb-0'
          classNameLine='bg-white/75'
          classNameText='opacity-75'
        />
      </div>
      <div className='text-white mt-6 md:mt-0 lg:col-span-8 z-10'>
        <h3 className='text-xl md:text-bb-3xl font-grotesk'>
          Von der E-Mail bis zu DATEV: Rechnungseingang ohne Handarbeit
        </h3>
        <p className='opacity-75 text-base md:text-xl leading-7 mt-6 mb-12 max-w-3xl'>
          Eingangsrechnungen herunterladen, umbenennen, ablegen und weiterleiten: Das haben wir für
          mehrere Kunden automatisiert. So kann das aussehen:
        </p>
        <StepList steps={steps} light headingLevel={4} />
        <p className='opacity-75 text-base md:text-xl leading-7 mt-12 max-w-3xl'>
          Für E-Rechnungen (XRechnung und ZUGFeRD) haben wir ein{' '}
          <a
            className='underline'
            href='https://github.com/bitbetterde/paperless-ngx-erechnung'
            target='_blank'
          >
            eigenes Open-Source-Plugin für Paperless-ngx
          </a>{' '}
          entwickelt.
        </p>
      </div>
    </>
  )
}

export default ExampleSection
