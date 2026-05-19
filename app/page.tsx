'use client';

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="bg-black/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            AI Tools BD
          </h1>
          <div className="flex gap-8 text-lg">
            <button onClick={() => scrollToSection('tools')} className="hover:text-purple-400 transition">টুলস</button>
            <button onClick={() => scrollToSection('blog')} className="hover:text-purple-400 transition">ব্লগ</button>
            <button onClick={() => scrollToSection('earn')} className="hover:text-purple-400 transition">টাকা আয়</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-28 pb-24 px-6 text-center bg-gradient-to-b from-gray-950 via-purple-950/20 to-gray-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            বাংলাদেশে সেরা<br />AI টুলস খুঁজুন
          </h2>
          <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            ফ্রি এবং পেইড সেরা AI টুলসের রিভিউ, তুলনা এবং অনলাইনে আয় করার সহজ উপায়
          </p>
          <button 
            onClick={() => scrollToSection('tools')}
            className="bg-purple-600 hover:bg-purple-700 text-xl px-12 py-5 rounded-2xl font-medium inline-block transition transform hover:scale-105"
          >
            টুলস দেখুন
          </button>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">জনপ্রিয় AI টুলস ২০২৬</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "ChatGPT", desc: "লেখা, কোডিং, আইডিয়া সবকিছুতে সেরা", link: "https://chat.openai.com" },
            { name: "Claude AI", desc: "সবচেয়ে বুদ্ধিমান ও নিরাপদ AI", link: "https://claude.ai" },
            { name: "Midjourney", desc: "অসাধারণ ছবি তৈরি করুন", link: "https://midjourney.com" },
            { name: "Gemini", desc: "Google এর শক্তিশালী AI", link: "https://gemini.google.com" },
            { name: "Perplexity", desc: "সবচেয়ে ভালো AI সার্চ ইঞ্জিন", link: "https://perplexity.ai" },
            { name: "Leonardo AI", desc: "ছবি ও ভিডিও জেনারেটর", link: "https://leonardo.ai" },
          ].map((tool, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 hover:border-purple-500 rounded-3xl p-8 transition-all hover:scale-105 group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-6 group-hover:rotate-6 transition"></div>
              <h3 className="text-3xl font-bold mb-3">{tool.name}</h3>
              <p className="text-gray-400 mb-8 text-lg">{tool.desc}</p>
              <a href={tool.link} target="_blank" className="text-purple-400 hover:text-purple-500 font-medium flex items-center gap-2">
                এখনই ব্যবহার করুন →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">সাম্প্রতিক ব্লগ</h2>
          <p className="text-gray-400 text-xl">শীঘ্রই নতুন আর্টিকেল যোগ করা হবে...</p>
        </div>
      </section>

      {/* Earn Money Section */}
      <section id="earn" className="py-20 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6">এই সাইট থেকে টাকা আয় করুন</h2>
          <p className="text-xl text-gray-400 mb-12">Google AdSense, Affiliate Marketing এবং Sponsored Review দিয়ে আয় করুন</p>
          <button className="bg-green-600 hover:bg-green-700 px-16 py-6 rounded-2xl text-2xl font-medium transition">
            আয়ের উপায় জানুন
          </button>
        </div>
      </section>

      <footer className="bg-black py-12 text-center text-gray-500 border-t border-gray-800">
        © 2026 AI Tools BD • বাংলাদেশ
      </footer>
    </div>
  );
}