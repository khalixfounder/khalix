import Image from "next/image";
import { notFound } from "next/navigation";
import Builder from "@/components/Builder";
import Guide from "@/components/Guide";
import Inside from "@/components/Inside";
import MockTest from "@/components/MockTest";
import Rail from "@/components/Rail";
import Nav from "@/components/Nav";
import OfficeFilm from "@/components/OfficeFilm";
import Stage from "@/components/Stage";
import { getContent, hasLang, LINKS } from "@/content";

const MODS = ["0.24,0.4", "0.43,0.58", "0.61,0.76", "0.79,1.1"], AT = ["0.24,0.42", "0.48,0.64", "0.7,0.84"], ROAD = ["0.3,0.5", "0.6,0.78", "0.86,1.1"], STEPS = ["-1,0.3", "0.3,0.5", "0.5,0.79", "0.79,1.1"];
// Simple Icons (CC0) belgilari
const CHANNELS = [
  ["Telegram", LINKS.telegram, "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"],
  ["WhatsApp", LINKS.whatsapp, "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"],
  ["Instagram", LINKS.instagram, "M12 2.2c3.2 0 3.6 0 4.8.1 1.2 0 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.200 15.600 2.200 15.200 2.200 12s0-3.600.1-4.800c0-1.200.2-1.800.4-2.200.2-.6.500-1 .900-1.400.400-.400.800-.700 1.400-.900.400-.200 1.100-.400 2.200-.400C8.400 2.200 8.800 2.200 12 2.200zm0 4.600a5.200 5.200 0 1 0 0 10.400 5.200 5.200 0 0 0 0-10.400zm0 2a3.200 3.200 0 1 1 0 6.400 3.200 3.200 0 0 1 0-6.400zm5.400-3.400a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 0 0 0-2.400z"],
  ["", LINKS.tel, "M6.600 10.800c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.300-.300.700-.400 1-.200 1.100.400 2.300.600 3.600.600.600 0 1 .400 1 1V20c0 .600-.400 1-1 1C10.600 21 3 13.400 3 4c0-.600.400-1 1-1h3.500c.600 0 1 .400 1 1 0 1.300.200 2.500.600 3.600.100.300 0 .700-.200 1l-2.300 2.200z"],
];

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params; if (!hasLang(lang)) notFound();
  const c = getContent(lang);
  return (
    <>
      <a className="skip" href="#main">{c.nav.skip}</a>
      <Nav c={c} lang={lang} />
      <main id="main">
        <OfficeFilm c={c} />

        <section id="taskflow" className="film taskflow" data-film data-tone="dark"><div className="pin">
          <Stage scene="taskflow" label={c.taskflow.alt} still={0.3} />
          <div className="intro" data-at="-1,0.18"><h2><Image src="/brand/task-flow-mark.svg" alt="" width={40} height={40} />Task Flow</h2><p className="big">{c.taskflow.title}</p><p>{c.taskflow.lead}</p></div>
          {c.taskflow.beats.map((b, i) => <div className="beat side" data-at={MODS[i]} key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>)}
        </div></section>
        <Inside id="taskflow" lang={lang} note={c.what.note} />

        <section id="joyspace" className="film joyspace" data-film data-tone="dark"><div className="pin">
          <Stage scene="joyspace" label={c.joyspace.alt} still={0.36} />
          <div className="intro" data-at="-1,0.15"><Image className="appicon" src="/brand/joyspace.webp" alt="" width={72} height={72} /><h2>JoySpace</h2><p className="big">{c.joyspace.title}</p><p>{c.joyspace.lead}</p></div>
          {c.joyspace.beats.map((b, i) => <div className="beat side" data-at={AT[i]} key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>)}
          <div className="beat top" data-at="0.91,1.1"><h3>{c.joyspace.end.title}</h3><p>{c.joyspace.end.text}</p></div>
        </div></section>
        <Inside id="joyspace" lang={lang} note={c.what.note} />

        <section id="kovex" className="film kovex" data-film data-tone="dark"><div className="pin">
          <Stage scene="kovex" label={c.kovex.alt} still={0.4} />
          <div className="intro" data-at="-1,0.2"><h2>KoveX Go</h2><p className="big">{c.kovex.title}</p><p>{c.kovex.lead}</p></div>
          {c.kovex.beats.map((b, i) => <div className={i < 2 ? "beat top" : "beat side"} data-at={ROAD[i]} key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>)}
        </div></section>
        <Inside id="kovex" lang={lang} note={c.what.note} />

        <section id="cora" className="film cora" data-film data-tone="light"><div className="pin">
          <Stage scene="cora" label={c.cora.alt} still={0.94} />
          <div className="intro" data-at="-1,0.17"><h2><Image src="/brand/cora.webp" alt="Cora" width={262} height={200} /></h2><p className="big">{c.cora.title}</p><p>{c.cora.lead}</p></div>
          <div className="beat side" data-at="0.86,1.1"><h3>{c.cora.end.title}</h3><ul className="mods">{c.cora.modules.map((m) => <li key={m}>{m}</li>)}</ul></div>
        </div></section>
        <Inside id="cora" lang={lang} note={c.what.note} />

        <section id="myestro" className="myestro" data-tone="light">
          <div className="say"><h2>MyEstro</h2><p className="big">{c.myestro.title}</p></div>
          <MockTest c={c.myestro.mock} lang={lang} />
          <ul className="modes">{c.myestro.modes.map((m) => <li key={m.title}><b>{m.title}</b><span>{m.text}</span></li>)}</ul>
        </section>

        <section id="process" className="film process" data-film data-tone="dark"><div className="pin">
          <Stage scene="process" label={c.process.alt} still={0.96} />
          <div className="intro" data-at="-1,0.14"><h2 className="big">{c.process.title}</h2></div>
          <ol className="side steps" data-at="0.17,1.1">{c.process.steps.map((s, i) => <li key={s.title} data-step={STEPS[i]}><h3>{s.title}</h3><div><p>{s.text}</p></div></li>)}</ol>
        </div></section>

        <section id="contact" className="contact" data-tone="dark">
          <Builder c={c.contact} />
          <figure><Image src="/abduraxmon.jpg" alt={c.founder.alt} width={771} height={686} sizes="(orientation: portrait) 100vw, 46vw" />
            <figcaption><div><b>{c.founder.name}</b><span>{c.founder.role}</span></div></figcaption></figure>
          <ul className="reach">{CHANNELS.map(([n, h, d]) => <li key={h} className={`by-${(n || "tel").toLowerCase()}`}><a href={h} aria-label={n || c.contact.call} title={n || c.contact.call} {...(h.startsWith("tel") ? {} : { target: "_blank", rel: "noopener" })}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></a></li>)}</ul>
        </section>
      </main>
      <Guide c={c} />
      <Rail c={c} />
      <footer data-tone="dark"><p><b>KHALIX</b> Solutions</p></footer>
    </>
  );
}
