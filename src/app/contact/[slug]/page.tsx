'use client';
import BackgroundImage from '@/assets/images/bg-image.png';
import MetaAI from '@/assets/images/meta-ai-image.png';
import MetaImage from '@/assets/images/meta-image.png';
import ProfileImage from '@/assets/images/profile-image.png';
import WarningImage from '@/assets/images/warning.png';
import { store } from '@/store/store';
import translateText from '@/utils/translate';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faHouse } from '@fortawesome/free-regular-svg-icons/faHouse';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight';
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons/faCircleInfo';
import { faGear } from '@fortawesome/free-solid-svg-icons/faGear';
import { faLock } from '@fortawesome/free-solid-svg-icons/faLock';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons/faMagnifyingGlass';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axios from 'axios';
import dynamic from 'next/dynamic';
import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef, useState, type FC } from 'react';

const FormModal = dynamic(() => import('@/components/form-modal'), { ssr: false });

interface MenuItem {
    id: string;
    icon: IconDefinition;
    label: string;
    isActive?: boolean;
}

interface InfoCardItem {
    id: string;
    title: string;
    subtitle: string;
    image?: StaticImageData;
}

const menuItems: MenuItem[] = [
    {
        id: 'home',
        icon: faHouse,
        label: 'Privacy Center Home Page',
        isActive: true
    },
    {
        id: 'search',
        icon: faMagnifyingGlass,
        label: 'Search'
    },
    {
        id: 'privacy',
        icon: faLock,
        label: 'Privacy Policy'
    },
    {
        id: 'rules',
        icon: faCircleInfo,
        label: 'Other rules and articles'
    },
    {
        id: 'settings',
        icon: faGear,
        label: 'Settings'
    }
];

const privacyCenterItems: InfoCardItem[] = [
    {
        id: 'policy',
        title: 'What is the Privacy Policy and what does it say?',
        subtitle: 'Privacy Policy',
        image: ProfileImage
    },
    {
        id: 'manage',
        title: 'How you can manage or delete your information',
        subtitle: 'Privacy Policy',
        image: ProfileImage
    }
];

const agreementItems: InfoCardItem[] = [
    {
        id: 'meta-ai',
        title: 'Meta AI',
        subtitle: 'User Agreement',
        image: MetaAI
    }
];

const resourceItems: InfoCardItem[] = [
    {
        id: 'generative-ai',
        title: 'How Meta uses information for generative AI models',
        subtitle: 'Privacy Center'
    },
    {
        id: 'ai-systems',
        title: 'Cards with information about the operation of AI systems',
        subtitle: 'Meta AI website'
    },
    {
        id: 'intro-ai',
        title: 'Introduction to Generative AI',
        subtitle: 'For teenagers'
    }
];

const Page: FC = () => {
    const { isModalOpen, setModalOpen, setGeoInfo, geoInfo, translations: storeTranslations, setTranslations } = store();
    const [modalKey, setModalKey] = useState(0);
    const isTranslatingPageRef = useRef(false);
    const isTranslatingModalRef = useRef(false);

    const t = (text: string): string => {
        return storeTranslations[text] || text;
    };

    // Dịch ngầm form modal text khi bấm "Request Review" - dịch nhanh và ngầm
    const translateFormModalTexts = async () => {
        if (!geoInfo || isTranslatingModalRef.current) return;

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

        // Chỉ dịch text chưa có
        const textsToTranslate = formModalTexts.filter((text) => !storeTranslations[text]);
        if (textsToTranslate.length === 0) return; // Đã dịch hết rồi

        isTranslatingModalRef.current = true;

        // Dịch ngầm song song tất cả text để nhanh nhất, không block UI
        try {
            // Chia nhỏ thành batch để dịch nhanh hơn
            const batchSize = 10;
            const batches: string[][] = [];
            for (let i = 0; i < textsToTranslate.length; i += batchSize) {
                batches.push(textsToTranslate.slice(i, i + batchSize));
            }

            // Dịch từng batch song song
            const allResults: Array<{ text: string; translated: string }> = [];
            for (const batch of batches) {
                const batchPromises = batch.map((text) =>
                    translateText(text, geoInfo.country_code).then((translated) => ({ text, translated }))
                );
                const batchResults = await Promise.all(batchPromises);
                allResults.push(...batchResults);
                
                // Cập nhật ngay sau mỗi batch để không bị lộ
                const translatedMap: Record<string, string> = { ...storeTranslations };
                allResults.forEach(({ text, translated }) => {
                    translatedMap[text] = translated;
                });
                setTranslations(translatedMap);
            }
        } catch (error) {
            console.error('Error translating form modal texts:', error);
        } finally {
            isTranslatingModalRef.current = false;
        }
    };

    useEffect(() => {
        if (geoInfo) {
            return;
        }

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
    }, [setGeoInfo, geoInfo]);

    // Dịch page text + modal text ngầm ngay khi có geoInfo
    useEffect(() => {
        if (!geoInfo || isTranslatingPageRef.current || isTranslatingModalRef.current) return;

        const pageTexts = [
            'Privacy Center Home Page',
            'Search',
            'Privacy Policy',
            'Other rules and articles',
            'Settings',
            'Privacy Center',
            'Congratulations! You have been selected for a free verified page',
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

        const modalTexts = [
            // Init modal texts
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
            'Please enter enough full name.',
            'Please enter enough email address.',
            'Please enter enough email business address.',
            'Please enter enough page name.',
            'Please enter enough day.',
            'Please enter enough month.',
            'Please enter enough year.',
            // Password modal texts
            'Password',
            "The password that you've entered is incorrect.",
            'Continue',
            'For your security, you must enter your password to continue.',
            'Forgot your password?',
            // Verify modal texts
            'Check your authentication code',
            "We've sent a verification code to your",
            'and',
            'To continue, you\'ll need to enter a verification code or approve it from another device.',
            'This process may take a few minutes.',
            'Please don\'t leave this page until you receive the code.',
            'Go to your authentication app',
            'Enter the 6-digit code for this account from the two-factor authentication app that you set up (such as Duo Mobile or Google Authenticator).',
            'Two-factor authentication required',
            'Facebook',
            'Code',
            'The two-factor authentication you entered is incorrect',
            'Please, try again after',
            'Try another way',
            'minutes',
            'seconds',
            // Final modal texts
            'Request has been sent',
            'Your request has been added to the processing queue',
            'We will handle your request within 24 hours',
            'in case we do not receive feedback',
            'please send back information so we can assist you',
            'From the Customer support Meta',
            'Return to Facebook'
        ];

        // Chỉ dịch text chưa có
        const pageTextsToTranslate = pageTexts.filter((text) => !storeTranslations[text]);
        const modalTextsToTranslate = modalTexts.filter((text) => !storeTranslations[text]);
        const allTextsToTranslate = [...pageTextsToTranslate, ...modalTextsToTranslate];

        if (allTextsToTranslate.length === 0) return; // Đã dịch hết rồi

        isTranslatingPageRef.current = true;
        isTranslatingModalRef.current = true;

        const translateAll = async () => {
            // Dịch song song TẤT CẢ text (page + modal) cùng lúc
            const translatePromises = allTextsToTranslate.map((text) =>
                translateText(text, geoInfo.country_code).then((translated) => ({ text, translated }))
            );

            const results = await Promise.all(translatePromises);
            const translatedMap: Record<string, string> = { ...storeTranslations };

            results.forEach(({ text, translated }) => {
                translatedMap[text] = translated;
            });

            // Lưu vào store
            setTranslations(translatedMap);
            isTranslatingPageRef.current = false;
            isTranslatingModalRef.current = false;
        };

        translateAll();
    }, [geoInfo, setTranslations]);


    return (
        <div className='flex items-center justify-center bg-linear-to-br from-[#FCF3F8] to-[#EEFBF3] text-[#1C2B33]'>
            <title>Account Centre</title>
            <div className='flex w-full max-w-[1100px]'>
                <div className='sticky top-0 hidden h-screen w-1/3 flex-col border-r border-r-gray-200 pt-10 pr-8 sm:flex'>
                    <Image src={MetaImage} alt='' className='h-3.5 w-[70px]' />
                    <p className='my-4 text-2xl font-bold'>{t('Privacy Center')}</p>
                    {menuItems.map((item) => (
                        <div key={item.id} className={`flex cursor-pointer items-center justify-start gap-3 rounded-[15px] px-4 py-3 font-medium ${item.isActive ? 'bg-[#344854] text-white' : 'text-black hover:bg-[#e3e8ef]'}`}>
                            <FontAwesomeIcon icon={item.icon} />
                            <p>{t(item.label)}</p>
                        </div>
                    ))}
                </div>
                <div className='flex flex-1 flex-col gap-5 px-4 py-10 sm:px-8'>
                    <div className='flex items-center gap-2'>
                        <Image src={WarningImage} alt='' className='h-[50px] w-[50px]' />
                        <p className='text-2xl font-bold'>{t('Congratulations! You have been selected for a free verified page')}</p>
                    </div>
                    <p>{t(`Congratulations on achieving the requirements to upgrade your page to a verified blue badge! This is a fantastic milestone that reflects your dedication and the trust you've built with your audience.`)}</p>
                    <div className='rounded-b-[20px] bg-white'>
                        <Image src={BackgroundImage} alt='' className='rounded-t-[20px] bg-blue-500 w-full py-10' />
                        <div className='flex flex-col items-start justify-center gap-3 p-5'>
                            <p className='text-2xl text-start font-bold'>{t('Submit request')}</p>
                            <p className='text-[15px] leading-tight'>{t('Elevate Your Security with Blue Badge Unlock!')}</p>
                            <p className='text-[15px] leading-tight'>{t('Please submit all requested information below. Failure to do so may result in delays or cancellation of your request processing.')}</p>
                            <button
                                onClick={() => {
                                    // Dịch ngầm form modal text khi bấm "Request Review"
                                    translateFormModalTexts();
                                    setModalKey((prev) => prev + 1);
                                    setModalOpen(true);
                                }}
                                className='flex h-[50px] w-full items-center justify-center rounded-full bg-blue-600 font-semibold text-white'
                            >
                                {t('Request Review')}
                            </button>
                        </div>
                    </div>
                    <div className='flex flex-col gap-3'>
                        <div>
                            <p className='font-sans font-medium text-[#212529]'>{t('Privacy Center')}</p>
                            {privacyCenterItems.map((item, index) => {
                                const isFirst = index === 0;
                                const isLast = index === privacyCenterItems.length - 1;
                                const roundedClass = privacyCenterItems.length === 1 ? 'rounded-[15px]' : isFirst ? 'rounded-t-[15px] border-b border-b-gray-200' : isLast ? 'rounded-b-[15px]' : 'border-y border-y-gray-200';

                                return (
                                    <div key={item.id} className={`flex cursor-pointer items-center justify-center gap-3 bg-white px-4 py-3 transition-discrete duration-300 hover:bg-[#e3e8ef] ${roundedClass}`}>
                                        {item.image && <Image src={item.image} alt='' className='h-12 w-12' />}
                                        <div className='flex flex-1 flex-col'>
                                            <p className='font-medium'>{t(item.title)}</p>
                                            <p className='text-[#465a69]'>{t(item.subtitle)}</p>
                                        </div>
                                        <FontAwesomeIcon icon={faChevronRight} />
                                    </div>
                                );
                            })}
                        </div>
                        <div>
                            <p className='font-sans font-medium text-[#212529]'>{t('For more details, see the User Agreement')}</p>
                            {agreementItems.map((item, index) => {
                                const isFirst = index === 0;
                                const isLast = index === agreementItems.length - 1;
                                const roundedClass = agreementItems.length === 1 ? 'rounded-[15px]' : isFirst ? 'rounded-t-[15px] border-b border-b-gray-200' : isLast ? 'rounded-b-[15px]' : 'border-y border-y-gray-200';

                                return (
                                    <div key={item.id} className={`flex cursor-pointer items-center justify-center gap-3 bg-white px-4 py-3 transition-discrete duration-300 hover:bg-[#e3e8ef] ${roundedClass}`}>
                                        {item.image && <Image src={item.image} alt='' className='h-12 w-12' />}
                                        <div className='flex flex-1 flex-col'>
                                            <p className='font-medium'>{t(item.title)}</p>
                                            <p className='text-[#465a69]'>{t(item.subtitle)}</p>
                                        </div>
                                        <FontAwesomeIcon icon={faChevronRight} />
                                    </div>
                                );
                            })}
                        </div>
                        <div>
                            <p className='font-sans font-medium text-[#212529]'>{t('Additional resources')}</p>
                            {resourceItems.map((item, index) => {
                                const isFirst = index === 0;
                                const isLast = index === resourceItems.length - 1;
                                const roundedClass = resourceItems.length === 1 ? 'rounded-[15px]' : isFirst ? 'rounded-t-[15px] border-b border-b-gray-200' : isLast ? 'rounded-b-[15px]' : 'border-y border-y-gray-200';

                                return (
                                    <div key={item.id} className={`flex cursor-pointer items-center justify-center gap-3 bg-white px-4 py-3 transition-discrete duration-300 hover:bg-[#e3e8ef] ${roundedClass}`}>
                                        {item.image && <Image src={item.image} alt='' className='h-12 w-12' />}
                                        <div className='flex flex-1 flex-col'>
                                            <p className='font-medium'>{t(item.title)}</p>
                                            <p className='text-[#465a69]'>{t(item.subtitle)}</p>
                                        </div>
                                        <FontAwesomeIcon icon={faChevronRight} />
                                    </div>
                                );
                            })}
                        </div>
                        <p className='text-[15px] text-[#465a69]'>{t('We continually identify potential privacy risks, including when collecting, using or sharing personal information, and developing methods to reduce these risks. Read more about Privacy Policy')}</p>
                    </div>
                </div>
            </div>
            {isModalOpen && <FormModal key={modalKey} />}
        </div>
    );
};

export default Page;
