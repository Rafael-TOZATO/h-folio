import Image from 'next/image'

export default function Home() {
  return (
    <main>
      <h1>Professional Technical Hub</h1>
      <p>
        Hub profissional de Rafael Ornelas Tozato com projetos em engenharia,
        qualidade, dados e inteligência artificial.
      </p>
      <Image
        src="/Banner_Hub.gif"
        alt="Professional Technical Hub - Engenharia de Software, Governança, BI e IA"
        width={640}
        height={360}
        unoptimized
      />
    </main>
  )
}
