import { Link } from 'react-router-dom';
import tuyaLogo from '../../assets/brands/tuya-logo.png';

type Variant = 'cbe' | 'lyra';

const COPY: Record<
  Variant,
  { productName: string; ctaLabel: string; ctaTo: string; testBlurb: string }
> = {
  cbe: {
    productName: 'TUYA CBE 2000 Pro',
    ctaLabel: 'TUYA CBE 2000 Pro: test, comparison & conclusion',
    ctaTo: '/battery-storage/compare',
    testBlurb:
      'We have been testing the TUYA CBE 2000 Pro in real home conditions. Our hands-on experience confirms how the Tuya platform ties monitoring, control, and expansion together for everyday use.',
  },
  lyra: {
    productName: 'TUYA Lyra 2500 AC',
    ctaLabel: 'TUYA Lyra 2500 AC: test, comparison & conclusion',
    ctaTo: '/battery-storage/compare',
    testBlurb:
      'We have been testing the TUYA-connected Lyra 2500 AC for residential retrofit scenarios. The same Tuya app ecosystem that powers larger systems keeps setup and day-to-day use straightforward.',
  },
};

export function TuyaBrandStorySection({ variant }: { variant: Variant }) {
  const { productName, ctaLabel, ctaTo, testBlurb } = COPY[variant];

  return (
    <section
      id="tuya-brand-story"
      className="border-b border-gray-200 bg-white py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 横屏 / 宽屏：左栏品牌 + 右栏正文；竖屏小屏：单列堆叠 */}
        <div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-start md:gap-10 lg:gap-14 [@media(orientation:landscape)_and_(min-width:480px)_and_(max-width:767px)]:grid-cols-2 [@media(orientation:landscape)_and_(min-width:480px)_and_(max-width:767px)]:gap-8"
        >
          <div className="flex min-w-0 flex-col">
            <h2 className="mb-4 flex flex-wrap items-center gap-3 text-2xl font-bold tracking-tight text-gray-900 md:mb-5 md:text-3xl">
              <span>Who is TUYA?</span>
              <img
                src={tuyaLogo}
                alt="Tuya"
                className="h-8 w-auto shrink-0 md:h-10"
              />
            </h2>
            <p className="text-sm font-medium text-gray-500">
              {productName}
            </p>
          </div>

          <div className="min-w-0 space-y-4 text-base leading-[1.75] text-gray-700">
            <p>
              TUYA (Tuya Smart) is an established technology company with more than a decade of
              experience in the IoT and smart home market. It is one of the world&apos;s leading
              providers of smart platform solutions, working with over 8,400 brands and
              manufacturers across more than 200 countries and regions.
            </p>
            <p>
              For consumers, this means: when a product is marketed as <strong>Powered by Tuya</strong>{' '}
              or <strong>works with the Tuya / Smart Life ecosystem</strong>, there is a mature,
              widely adopted platform behind it for apps, device interoperability, and long-term
              support—not a one-off app from an unknown vendor.
            </p>
            <p>{testBlurb}</p>
          </div>
        </div>

        <div className="mt-8 md:mt-10">
          <Link
            to={ctaTo}
            className="flex w-full items-center justify-center rounded-lg bg-[#3d8a28] px-5 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#347522] md:text-[15px]"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
