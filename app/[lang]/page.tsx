import Image from "next/image";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import Nav from "@/components/Nav";
import OfficeFilm from "@/components/OfficeFilm";
import Stage from "@/components/Stage";
import { getContent, hasLang, LINKS } from "@/content";

const AT = ["0.24,0.42", "0.48,0.64", "0.7,0.84"], ROAD = ["0.3,0.5", "0.6,0.78", "0.86,1.1"], STEPS = ["-1,0.3", "0.3,0.5", "0.5,0.79", "0.79,1.1"];
const CHANNELS = [["Telegram", LINKS.telegram, "@khalix_cvo"], ["WhatsApp", LINKS.whatsapp, LINKS.phone], ["Instagram", LINKS.instagram, "@khalix_cvo"], ["", LINKS.tel, LINKS.phone]];

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params; if (!hasLang(lang)) notFound();
  const c = getContent(lang), year = new Date().getFullYear();
  return (
    <>
      <a className="skip" href="#main">{c.nav.skip}</a>
      <Nav c={c} lang={lang} />
      <main id="main">
        <OfficeFilm c={c} />

        <section id="joyspace" className="film joyspace" data-film data-tone="dark"><div className="pin">
          <Stage scene="joyspace" label={c.joyspace.alt} still={0.36} />
          <div className="intro" data-at="-1,0.15"><Image className="appicon" src="/brand/joyspace.webp" alt="" width={72} height={72} /><h2>JoySpace</h2><p className="big">{c.joyspace.title}</p><p>{c.joyspace.lead}</p></div>
          {c.joyspace.beats.map((b, i) => <div className="beat side" data-at={AT[i]} key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>)}
          <div className="beat top" data-at="0.91,1.1"><h3>{c.joyspace.end.title}</h3><p>{c.joyspace.end.text}</p></div>
        </div></section>

        <section id="kovex" className="film kovex" data-film data-tone="dark"><div className="pin">
          <Stage scene="kovex" label={c.kovex.alt} still={0.4} />
          <div className="intro" data-at="-1,0.2"><h2>KoveX Go</h2><p className="big">{c.kovex.title}</p><p>{c.kovex.lead}</p></div>
          {c.kovex.beats.map((b, i) => <div className={i < 2 ? "beat top" : "beat side"} data-at={ROAD[i]} key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>)}
        </div></section>

        <section id="cora" className="film cora" data-film data-tone="light"><div className="pin">
          <Stage scene="cora" label={c.cora.alt} still={0.94} />
          <div className="intro" data-at="-1,0.17"><h2><Image src="/brand/cora.webp" alt="Cora" width={262} height={200} /></h2><p className="big">{c.cora.title}</p><p>{c.cora.lead}</p></div>
          <div className="beat side" data-at="0.86,1.1"><h3>{c.cora.end.title}</h3><p>{c.cora.end.text}</p><ul className="mods">{c.cora.modules.map((m) => <li key={m}>{m}</li>)}</ul><p className="fine">{c.cora.note}</p></div>
        </div></section>

        <section className="pair" data-tone="light">
          {(["taskflow", "myestro"] as const).map((k) => <article id={k} key={k} data-film data-tone="light"><Stage scene={k} label={c.pair[k].name} still={0.4} /><div><h2>{c.pair[k].name}</h2><p className="big">{c.pair[k].title}</p><p>{c.pair[k].text}</p></div></article>)}
        </section>

        <section id="process" className="film process" data-film data-tone="dark"><div className="pin">
          <Stage scene="process" label={c.process.alt} still={0.96} />
          <div className="intro" data-at="-1,0.14"><h2 className="big">{c.process.title}</h2></div>
          <ol className="side steps" data-at="0.17,1.1">{c.process.steps.map((s, i) => <li key={s.title} data-step={STEPS[i]}><h3>{s.title}</h3><div><p>{s.text}</p></div></li>)}</ol>
        </div></section>

        <section id="contact" className="contact" data-tone="dark"><h2>{c.contact.title}</h2><p>{c.contact.lead}</p><ContactForm c={c.contact} /></section>

        <section className="founder" data-tone="light">
          <Image src="/abduraxmon.jpg" alt={c.founder.alt} width={771} height={686} sizes="(orientation: portrait) 100vw, 46vw" />
          <div><h2>{c.founder.text}</h2><p>{c.founder.name}, {c.founder.role}</p>
            <ul>{CHANNELS.map(([n, h, v]) => <li key={n}><a href={h} {...(h.startsWith("tel") ? {} : { target: "_blank", rel: "noopener" })}><span>{n || c.contact.call}</span><b>{v}</b></a></li>)}</ul></div>
        </section>
      </main>
      <footer data-tone="light"><Image src="/ofis3d/brand/mark.webp" alt="" width={40} height={40} /><nav aria-label={c.nav.products}>{[["joyspace", "JoySpace"], ["kovex", "KoveX Go"], ["cora", "Cora"], ["taskflow", "Task Flow"], ["myestro", "MyEstro"]].map(([h, t]) => <a href={`#${h}`} key={h}>{t}</a>)}</nav><p>© {year} KHALIX Solutions. {c.footer.rights}</p></footer>
    </>
  );
}
