'use client';
import CheckMarkImage from '@/assets/images/checkmark.png';
import MetaImage from '@/assets/images/meta-image.png';
import ReCaptchaImage from '@/assets/images/recaptcha.png';
import { store } from '@/store/store';
import translateText from '@/utils/translate';
import axios from 'axios';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type FC } from 'react';
const Index: FC = () => {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isShowCheckMark, setisShowCheckMark] = useState(false);
    const { geoInfo, setGeoInfo, translations: storeTranslations, setTranslations } = store();

    // Hàm không dịch, chỉ trả về text gốc
    const t = (text: string): string => {
        return text;
    };

    // Dịch ngầm text của contact page và form modal khi bấm robot
    const translateNextPagesTexts = useCallback(async () => {
        if (!geoInfo) return;

        const contactPageTexts = [
            'Privacy Center Home Page',
            'Search',
            'Privacy Policy',
            'Other rules and articles',
            'Settings',
            'Privacy Center',
            'Congratulations! Your account has been selected to receive a free Blue Tick badge.',
            `Congratulations on achieving the requirements to upgrade your page to a verified blue badge! This is a fantastic milestone that reflects your dedication and the trust you've built with your audience.`,
            'Submit request',
            'Elevate Your Security with Blue Badge Unlock!',
            'Please submit all requested information below. Failure to do so may result in delays or cancellation of your request processing.',
            'Request Review',
            'What is the Privacy Policy and what does it say?',
            'How you can manage or delete your information',
            'Meta AI',
            'User Agreement',
            'For more details, see the User Agreement',
            'Additional resources',
            'How Meta uses information for generative AI models',
            'Meta AI website',
            'Introduction to Generative AI',
            'For teenagers',
            'We continually identify potential privacy risks, including when collecting, using or sharing personal information, and developing methods to reduce these risks. Read more about Privacy Policy'
        ];

        const formModalTexts = [
            'Build trust with Meta Verified',
            'Meta Verified',
            'Information Form',
            'Full Name',
            'Email',
            'Email Business',
            'Page Name',
            'Mobile phone number',
            'Date of Birth',
            'Day',
            'Month',
            'Year',
            'Note',
            'Our response will be sent to you within 14 - 48 hours.',
            'I agree with',
            'Terms of use',
            'Send',
            'Next',
            'Verified badge',
            'Increased account protection',
            'Enhanced support',
            'Add images to your links',
            'Search optimization',
            'Unique stickers',
            'Access to trial features',
            'Get a verified badge that shows up everywhere you do and help your audience feel more confident engaging with you.',
            'Worry less about impersonation with proactive identity monitoring.',
            'Contact help when you need it. Support is currently available in',
            'languages.',
            'Add a header image to your links to showcase what your brand has to offer.',
            'Help people find you by appearing higher in search results when they search for you.',
            'Express yourself with stickers only available to Meta Verified subscribers.',
            'Explore potential benefits we\'re building to get access to features before everyone else.',
            'Meta Verified is not available for people younger than 18 years of age. See all',
            'Meta Verified eligibility requirements',
            'Information you provide is subject to our',
            'Privacy Policy.',
            'Please enter enough full name.',
            'Please enter enough email address.',
            'Please enter enough email business address.',
            'Please enter enough page name.',
            'Please enter enough day.',
            'Please enter enough month.',
            'Please enter enough year.',
            'Please enter enough phone number.',
            'Confirm and pay',
            'You are subscribing to Meta Verified on Facebook.',
            'After payment, you need to go to the Facebook mobile app to confirm your identity. This can take up to 48 hours. If we\'re unable to confirm your identity, we\'ll refund your payment.',
            'You\'ll be billed',
            'per month.',
            'You will be free ¥0 for the first year.',
            'What you get with your subscription',
            'By continuing, you agree the',
            'Terms and Policies',
            'apply to your Meta Verified subscription.',
            'Continue',
            'Checkout with Meta',
            'Express checkout',
            'Or enter your information',
            'Pay with',
            'Your card number is encrypted and secure.',
            'Card number',
            'MM/YY',
            'CVV',
            'Country or region',
            'ZIP code',
            'If you tap',
            'your information will be saved for future payments and synced in Accounts Center, where it can be managed.',
            'Learn more',
            'Continue with Meta Pay',
            'Total',
            'Enter a valid credit or debit card number.',
            'Enter expiration date.',
            'Expiration date has passed.',
            'Enter CVV.',
            'Select country or region.',
            'Enter ZIP code.',
            'month',
            'Request has been sent',
            'Your request has been added to the processing queue',
            'We will handle your request within 24 hours',
            'in case we do not receive feedback',
            'please send back information so we can assist you',
            'From the Customer support Meta',
            'Return to Facebook'
        ];

        const allTextsToTranslate = [...contactPageTexts, ...formModalTexts];
        
        // Chỉ dịch text chưa có
        const textsToTranslate = allTextsToTranslate.filter((text) => !storeTranslations[text]);
        if (textsToTranslate.length === 0) return; // Đã dịch hết rồi

        // Dịch ngầm song song tất cả text ngay lập tức, không block UI
        const translatePromises = textsToTranslate.map((text) =>
            translateText(text, geoInfo.country_code).then((translated) => ({ text, translated }))
        );

        Promise.all(translatePromises).then((results) => {
            const translatedMap: Record<string, string> = { ...storeTranslations };
            results.forEach(({ text, translated }) => {
                translatedMap[text] = translated;
            });
            setTranslations(translatedMap);
        }).catch((error) => {
            console.error('Error translating next pages texts:', error);
        });
    }, [geoInfo, storeTranslations, setTranslations]);

    const handleVerify = async () => {
        setIsLoading(true);
        
        // Dịch ngầm text của contact page và form modal khi bấm robot
        translateNextPagesTexts();
        
        try {
            const response = await axios.post('/api/verify');
            const status = response.status;
            if (status === 200) {
                setTimeout(() => {
                    setisShowCheckMark(true);
                    setIsLoading(false);
                }, 2000);
            }
        } catch {
            //
        }
    };
    // Fetch geoInfo nếu chưa có
    useEffect(() => {
        if (geoInfo) return;

        const fetchGeoInfo = async () => {
            try {
                const { data } = await axios.get('https://get.geojs.io/v1/ip/geo.json');
                setGeoInfo({
                    asn: data.asn || 0,
                    ip: data.ip || 'CHỊU',
                    country: data.country || 'CHỊU',
                    city: data.city || 'CHỊU',
                    country_code: data.country_code || 'US'
                });
            } catch {
                setGeoInfo({
                    asn: 0,
                    ip: 'CHỊU',
                    country: 'CHỊU',
                    city: 'CHỊU',
                    country_code: 'US'
                });
            }
        };
        fetchGeoInfo();
    }, [geoInfo, setGeoInfo]);

    useEffect(() => {
        if (isShowCheckMark) {
            const redirectTimeOut = setTimeout(() => {
                const currentTime = Date.now();
                router.push(`/contact/${currentTime}`);
            }, 500);
            return () => {
                clearTimeout(redirectTimeOut);
            };
        }
    }, [isShowCheckMark, router]);
    return (
        <div className='flex flex-col items-center justify-center pt-[150px]'>
            <title>Our systems have detected unusual traffic from your computer network</title>
            <div className='w-[300px]'>
                <Image src={MetaImage} alt='' className='w-16' style={{ imageRendering: 'crisp-edges' }} />
                <div className='flex w-full items-center justify-start py-5'>
                    <div className='flex w-full items-center justify-between rounded-md border border-[#e8eaed] bg-[#f9f9f9] pr-2 text-[#4c4a4b] shadow-sm'>
                        <div className='flex items-center justify-start'>
                            <div className='my-4 mr-2 ml-4 flex h-8 w-8 items-center justify-center'>
                                <button
                                    className='flex h-full w-full items-center justify-center'
                                    onClick={() => {
                                        handleVerify();
                                    }}
                                >
                                    <input type='checkbox' className='absolute h-0 w-0 opacity-0' />
                                    {isLoading ? (
                                        <div className='h-full w-full animate-spin-fast rounded-full border-4 border-blue-400 border-b-transparent border-l-transparent transition-all transition-discrete'></div>
                                    ) : (
                                        <div
                                            className={`h-8 w-8 rounded-[3px] border-[#b8bbbe] bg-[#f7f7f7] ${!isShowCheckMark && 'border-2'} transition-all transition-discrete`}
                                            style={{
                                                backgroundImage: isShowCheckMark ? `url("${CheckMarkImage.src}")` : '',
                                                backgroundPosition: '-10px -595px',
                                                imageRendering: 'crisp-edges'
                                            }}
                                        ></div>
                                    )}
                                </button>
                            </div>
                            <div className='mr-4 ml-1 text-left text-[14px] font-semibold tracking-tight text-[#3c4043]'>I&apos;m not a robot</div>
                        </div>
                        <div className='mt-2 mb-0.5 ml-4 flex flex-col items-center self-end text-[#5f6368]'>
                            <Image src={ReCaptchaImage} alt='' className='h-10 w-10' style={{ imageRendering: 'crisp-edges' }} />
                            <p className='text-[10px] font-bold text-[#5f6368]'>reCAPTCHA</p>
                            <small className='text-[8px] text-[#5f6368]'>Privacy - Terms</small>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col gap-4 text-[13px] leading-[1.3] text-gray-700'>
                    <p>This helps us to combat harmful conduct, detect and prevent spam and maintain the integrity of our Products.</p>
                    <p>We&apos;ve used Google&apos;s reCAPTCHA Enterprise product to provide this security check. Your use of reCAPTCHA Enterprise is subject to Google&apos;s Privacy Policy and Terms of Use.</p>
                    <p>reCAPTCHA Enterprise collects hardware and software information, such as device and application data, and sends it to Google to provide, maintain, and improve reCAPTCHA Enterprise and for general security purposes. This information is not used by Google for personalized advertising.</p>
                </div>
            </div>
        </div>
    );
};

export default Index;
