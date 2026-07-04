import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import ThreeHero from "../components/ThreeHero";  
const MEMORIES = [
  {
    img: '/images/akka1.jpg',
    title: 'The Smile I Never Forget',
    text: 'Your smile always brings happiness to everyone around you.',
    tag: 'Always Smiling',
    imgHeight: '200%',
  },
  {
    img: '/images/akka2.jpg',
    title: 'My Support System',
    text: 'You are not only my Akka, you are a blessing in my life.',
    tag: 'My Strength',
    imgHeight: '300%',
  },
  {
    img: '/images/akka3.jpg',
    title: 'Funny Moments',
    text: 'Some memories make us laugh forever, and you gave me many.',
    tag: 'Timeless',
    imgHeight: '150%',
  },
  {
    img: '/images/akka4.jpg',
    title: 'Forever Special',
    text: 'No gift can ever match the value of your love and care.',
    tag: 'Irreplaceable',
    imgHeight: '240%',
  },
  {
  img: "/images/akka5.jpg",
  title: "A Heart Full of Kindness ❤️",
  text: "Your kindness touches every heart around you. You always make people feel loved, respected, and happy.",
  tag: "Kind Heart",
  imgHeight: '240%',
},
{
  img: "/images/akka6.jpg",
  title: "A Journey of Beautiful Memories 🌸",
  text: "Every moment spent with you has become a beautiful memory that I will treasure forever.",
  tag: "Precious Moments",
  imgHeight: '240%',
},
{
  img: "/images/akka7.jpg",
  title: "The Light in My Life ✨",
  text: "Whenever life feels difficult, your words and support become the light that guides me forward.",
  tag: "Guiding Light",
  imgHeight: '240%',
},
{
  img: "/images/akka8.jpg",
  title: "A Bond Beyond Words 💖",
  text: "Some relationships cannot be explained with words. They are felt with the heart, and ours is one of them.",
  tag: "Forever Bond",
  imgHeight: '150%',
},
{
  img: "/images/akka9.jpg",
  title: "Forever in My Heart 🌹",
  text: "No matter where life takes us, you will always have a special place in my heart. Happy Birthday, my dear Udanpirava Akka.",
  tag: "Forever Loved",
  imgHeight: '240%',
}
]

function MemoryCard({ memory, index }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      style={{
        background: '#fff',
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
        cursor: 'default',
      }}
    >
      <div style={{
        position: 'relative',
        height: 260, overflow: 'hidden', background: 'var(--blush)',
      }}>
        <img
          src={memory.img}
          alt={memory.title}
          style={{
            width: '100%',
            height: memory.imgHeight,
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          onError={e => {
            e.target.parentElement.style.background = 'linear-gradient(135deg, #fce4ec, #f3e5f5)'
            e.target.style.display = 'none'
          }}
        />
        <div style={{
          position: 'absolute', top: 14, right: 14,
          background: 'var(--rose)',
          color: '#fff', fontSize: 11,
          fontFamily: 'var(--font-body)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          padding: '4px 12px',
          borderRadius: 20,
        }}>
          {memory.tag}
        </div>
      </div>
      <div style={{ padding: '24px 24px 28px' }}>
        <h3 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 22, fontWeight: 400,
          color: 'var(--ink)', marginBottom: 8,
        }}>
          {memory.title}
        </h3>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 15, lineHeight: 1.7,
          color: 'var(--muted)',
        }}>
          {memory.text}
        </p>
      </div>
    </motion.div>
  )
}

export default function MemoriesPage() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section
      id="memories"
      className="section-wrap"
      style={{ background: 'var(--cream)', alignItems: 'flex-start' }}
      ref={ref}
    >
      <div style={{ maxWidth: 1080, width: '100%', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <p style={{
            fontSize: 11, letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--rose)',
            marginBottom: 16, fontFamily: 'var(--font-body)',
          }}>
            Our Beautiful Moments
          </p>
          <h2 className="serif-title" style={{
            fontSize: 'clamp(28px, 5vw, 44px)',
            color: 'var(--ink)',
          }}>
            A Memory Journey 📖
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 28,
        }}>
          {MEMORIES.map((m, i) => (
            <MemoryCard key={i} memory={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
