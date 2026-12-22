<?php

declare(strict_types=1);

namespace OlaShai;

final class SiteData
{
    public static function all(): array
    {
        return [
            'company' => [
                'name' => 'OLA SHAI GLOBAL SERVICES LTD',
                'shortName' => 'Ola Shai Global Services Ltd',
                'tagline' => 'We Are Leader In Electrical Industrial Market',
                'yearsExperience' => 20,
                'phone' => '+234 903 974 2885',
                'phoneSecondary' => '+234 901 711 9044',
                'email' => 'info@olashai.com',
                'supportEmail' => 'support@olashai.com',
                'address' => '11b Sapara Williams Close, Off Adeola Odeku, Victoria Island, Lagos',
                'mapDirectionUrl' => 'https://www.google.com/maps/search/?api=1&query=11b+Sapara+Williams+Close+Off+Adeola+Odeku+Victoria+Island+Lagos',
                'logo' => '/img/ola-shai-one.png',
                'brandBanner' => '/img/ola-shai.jpg',
                'poweredBy' => [
                    'name' => 'Premegage Tech',
                    'url' => 'https://premegagetech.com/',
                ],
                'social' => [
                    'facebook' => '#',
                    'twitter' => '#',
                    'linkedin' => '#',
                    'instagram' => '#',
                    'youtube' => '#',
                ],
                'businessHours' => [
                    ['days' => 'Monday - Friday', 'hours' => '09:00 am - 07:00 pm'],
                    ['days' => 'Saturday', 'hours' => '09:00 am - 12:00 pm'],
                    ['days' => 'Sunday', 'hours' => 'Closed'],
                ],
            ],
            'heroSlides' => [
                [
                    'id' => 1,
                    'eyebrow' => 'Welcome to',
                    'title' => 'OLA SHAI GLOBAL SERVICES LTD',
                    'image' => '/img/ola-shai-one.png',
                    'ctaLabel' => 'Explore More',
                    'ctaLink' => '/about',
                ],
                [
                    'id' => 2,
                    'eyebrow' => '20 Years of Working Experience',
                    'title' => 'The Best Reliable Electrical Solution',
                    'image' => '/img/electric.jpg',
                    'ctaLabel' => 'Explore More',
                    'ctaLink' => '/service',
                ],
            ],
            'capabilities' => [
                'Power & Energy',
                'Civil Engineering',
                'Chemical Engineering',
                'Mechanical Engineering',
                'Oil & Gas Engineering',
            ],
            'facts' => [
                ['icon' => 'fa-certificate', 'value' => 20, 'label' => 'Years Experience'],
                ['icon' => 'fa-users-cog', 'value' => 10, 'label' => 'Team Members'],
                ['icon' => 'fa-users', 'value' => 3500, 'label' => 'Happy Clients'],
                ['icon' => 'fa-check-double', 'value' => 1839, 'label' => 'Projects Done'],
            ],
            'features' => [
                [
                    'title' => 'Experienced Workers',
                    'description' => 'Certified electrical and industrial engineers with over two decades of field expertise.',
                ],
                [
                    'title' => 'Reliable Industrial Services',
                    'description' => 'Safe, compliant, and dependable execution across power, civil, gas, and water systems.',
                ],
                [
                    'title' => '24/7 Customer Support',
                    'description' => 'Responsive technical assistance and ongoing maintenance whenever your facility needs us.',
                ],
            ],
            'services' => self::services(),
            'projects' => self::projects(),
            'team' => self::team(),
            'testimonials' => self::testimonials(),
        ];
    }

    public static function services(): array
    {
        return [
            [
                'id' => 'civil-gas-engineering',
                'title' => 'Civil & Gas Engineering',
                'image' => '/img/service-1.jpg',
                'description' => 'Structural civil works, industrial piping, and safe gas distribution engineering tailored to regulatory standards.',
            ],
            [
                'id' => 'power-energy-engineering',
                'title' => 'Power & Energy Engineering',
                'image' => '/img/service-2.jpg',
                'description' => 'End-to-end electrical installations, power distribution panels, industrial wiring, and energy efficiency solutions.',
            ],
            [
                'id' => 'plumbing-water-treatment',
                'title' => 'Plumbing & Water Treatment',
                'image' => '/img/service-3.jpg',
                'description' => 'Commercial plumbing networks, industrial water treatment systems, and reliable utility infrastructure.',
            ],
        ];
    }

    public static function projects(): array
    {
        return [
            ['id' => 1, 'title' => 'Auto Engineering', 'image' => '/img/project-1.jpg'],
            ['id' => 2, 'title' => 'Civil Engineering', 'image' => '/img/project-2.jpg'],
            ['id' => 3, 'title' => 'Gas Engineering', 'image' => '/img/project-3.jpg'],
            ['id' => 4, 'title' => 'Power Engineering', 'image' => '/img/project-4.jpg'],
            ['id' => 5, 'title' => 'Energy Engineering', 'image' => '/img/project-5.jpg'],
            ['id' => 6, 'title' => 'Water Engineering', 'image' => '/img/project-6.jpg'],
        ];
    }

    public static function team(): array
    {
        return [
            [
                'id' => 1,
                'name' => 'Akinola Oluwaseyi Olaide',
                'role' => 'CEO & Founder',
                'image' => '/img/profile.png',
                'social' => ['facebook' => '#', 'twitter' => '#', 'instagram' => '#'],
            ],
            [
                'id' => 2,
                'name' => 'Olanrewaju Victor',
                'role' => 'Project Manager',
                'image' => '/img/profile.png',
                'social' => ['facebook' => '#', 'twitter' => '#', 'instagram' => '#'],
            ],
            [
                'id' => 3,
                'name' => 'Balogun Oscar',
                'role' => 'Lead Engineer',
                'image' => '/img/profile.png',
                'social' => ['facebook' => '#', 'twitter' => '#', 'instagram' => '#'],
            ],
        ];
    }

    public static function testimonials(): array
    {
        return [
            [
                'id' => 1,
                'quote' => 'Working with Ola Shai Global Services Ltd was a game-changer for our project. Their team delivered exceptional electrical engineering solutions on time and with unmatched precision. From design to installation, every step was handled with professionalism and attention to detail. We couldn’t be happier with the results, and we look forward to partnering with them again in the future.',
                'name' => 'Mrs. Adeola A',
                'role' => 'Facility Manager',
                'image' => '/img/testimonial-1.jpg',
            ],
            [
                'id' => 2,
                'quote' => 'Ola Shai Global Services Ltd exceeded our expectations. Their expertise in electrical engineering and their commitment to quality made our project stress-free. We now have a safe, reliable, and efficient system thanks to their work.',
                'name' => 'Engr. Michael O',
                'role' => 'Construction Project Lead',
                'image' => '/img/profile.png',
            ],
            [
                'id' => 3,
                'quote' => 'The professionalism and skill displayed by Ola Shai Global Services Ltd are second to none. They listened to our needs, offered practical solutions, and delivered exactly what they promised — on time and within budget.',
                'name' => 'Mrs. Funke A',
                'role' => 'Business Owner',
                'image' => '/img/profile.png',
            ],
        ];
    }
}
