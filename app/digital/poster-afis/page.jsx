import React from 'react'
import Link from 'next/link'

function page() {
  return (
    <div className='bg-linear-to-tl from-amber-50 to-red-900 w-full h-full flex flex-col justify-center items-center pb-10 py-10'>
        <div className='flex py-20 gap-5 text-center'>
        <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-125 hover:shadow-amber-100 duration-300'>01</div>
        <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-125 hover:shadow-amber-100 duration-300'>01</div>
        <div className='w-70 h-60 bg-amber-800 rounded-4xl hover:scale-125 hover:shadow-amber-100 duration-300'>01</div>
        </div>
        <div className='bg-amber-50 rounded-3xl w-[60%] py-10'>
            <div className='flex justify-center'>
                <div className='border-b-4 w-[80%] text-center text-indigo-900'>
                <h1 className='text-3xl text-indigo-900 w-full'>Poster ve Afiş Baskı Hizmetleri | Doray Reklam</h1>
                 </div>
            </div>

        <div className=' text-center  my-5'>
            <h2 className='text-3xl text-indigo-900 p-3'>Poster ve Afiş Baskı: En Canlı Görsellerle Markanızı Öne Çıkarın</h2>
            <p className='p-3'>
                Bir kampanya duyurusu, etkinlik tanıtımı ya da ürün lansmanı… Kitlelere ulaşmanın ve anında dikkat çekmenin en kesin yolu Poster ve Afiş kullanmaktır. Mağaza vitrinlerinden fuar standlarına, iç mekan dekorasyonundan dış mekan ilanlarına kadar geniş bir kullanım alanına sahip olan yüksek çözünürlüklü Afiş Baskı hizmetlerimizle, mesajınızın gürültüde kaybolmamasını sağlıyoruz. Markanızın mesajını en büyük ve en canlı haliyle sergileyin.
            </p>
            <h2 className='text-3xl text-indigo-900 p-3'>Afişler Neden Etkili Bir Tanıtım Aracıdır?</h2>
            <p className='p-3'>
                Posterler, diğer reklam materyallerine göre daha uygun maliyetle ve daha geniş bir alana görsel hakimiyet kurmanızı sağlar.Posterler, diğer reklam materyallerine göre daha uygun maliyetle ve daha geniş bir alana görsel hakimiyet kurmanızı sağlar.
            </p>
            <h2 className='text-3xl text-indigo-900 p-3'>Temel Afiş Ebatları</h2>
            <ul>
                <li><span className='font-bold'>Küçük Boy (İç Mekan):</span> 32×47 cm, 34×49 cm</li>
                <li><span className='font-bold'>Orta Boy: </span> 50×70 cm (Standart Kampanya Afişi)</li>
                <li><span className='font-bold'>Büyük Boy (Dış Mekan/Fuar):</span> 70×100 cm, 100×150 cm ve özel ebatlar</li>
            </ul>
        </div>
        <div className='text-center  my-5'>
            <p className='p-3'>
                <table className='border-2 w-full'>
                    <tr className='border-2'>
                        <td className='border-2'>Özellik</td>
                        <td className='border-2'>Tercih Edilen Seçenekler</td>
                    </tr>
                    <tr className='border-2'>
                        <td className='border-2 font-bold'>Kağıt Cinsi ve Gramajı</td>
                        <td className='border-2'>105 gr, 135 gr, 150 gr Kuşe (Ekonomik) veya 200 gr, 250 gr Kuşe/Bristol (Premium)</td>
                    </tr>
                    <tr className='border-2'>
                        <td className='border-2 font-bold'>Baskı Tekniği</td>
                        <td className='border-2'>Canlı ve detaylı görseller için yüksek çözünürlüklü Ofset veya Dijital Baskı</td>
                    </tr>
                    <tr className='border-2'>
                        <td className='border-2 font-bold'>Baskı Yönü</td>
                        <td className='border-2'>Dayanıklılık için UV koruyucu Selefon kaplama (Mat/Parlak).</td>
                    </tr>
                    <tr className='border-2'>
                        <td className='border-2 font-bold'>Ekstra Uygulama (Opsiyonel)</td>
                        <td className='border-2'>Dayanıklılık için UV koruyucu Selefon kaplama (Mat/Parlak).</td>
                    </tr>
                </table>
            </p>
        </div>
            <div className='bg-amber-50 rounded-3xl text-center w-full my-5 px-5' >
            <h2 className='text-3xl text-indigo-900 p-3'>Etkili Afiş Tasarımı İçin İpuçları</h2>
             <p>Mükemmel baskı kalitemizden en iyi verimi almak için tasarım sürecinde şu noktalara dikkat etmelisiniz:</p>
            <ol className='w-full flex justify-center'>
                <table className='text-left  gap-y-10'>
                    <tr>
                        <td><span className='font-extrabold tracking-wide text-xl'>Kısa ve Net Mesaj: </span></td>
                        <td>Kullanılan tüm görsellerin baskı ebadına göre en az 300 DPI (inç başına nokta) çözünürlükte olmasına dikkat edin.</td>
                    </tr>
                    <tr>
                        <td><span className='font-extrabold tracking-wide text-xl'>Yüksek Çözünürlük: </span></td>
                        <td>Hastane yönlendirme, AVM yönlendirme, ofis yönlendirme levhaları</td>
                    </tr>
                                        <tr>
                        <td><span className='font-extrabold tracking-wide text-xl'>Doğru Renk Modu: </span></td>
                        <td>Tasarım dosyanızı mutlaka matbaa standardı olan CMYK modunda hazırlayın, aksi takdirde renklerde ton farklılıkları oluşabilir.</td>
                    </tr>
                    <tr>
                        <td><span className='font-extrabold tracking-wide text-xl'>Taşma Payı (Bleed): </span></td>
                        <td>Kesim hatalarını önlemek için tasarım etrafına 3-5 mm’lik taşma payı bırakmayı unutmayın.</td>
                    </tr>          
                </table>
            </ol>
        </div>
        <div className='py-2 flex justify-center'>
        <div className='border-b-2 font-bold tracking-wide hover:scale-110 duration-500 hover:text-amber-800'><Link href="/iletisim">Tasarım ve iletişim için tıklayınız.</Link></div>
        </div>
        </div>
    </div>
  )
}

export default page
 