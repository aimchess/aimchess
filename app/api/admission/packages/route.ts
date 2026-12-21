import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

// Default initial packages to fallback to if database has no custom packages yet
// Official AIM Chess Academy Pricing Packages (India, UAE AED, Malaysia MYR, and Global USD)
const DEFAULT_PACKAGES = [
  // --- 1-TO-1 PREMIUM COACHING (MOST POPULAR) ---
  {
    id: 'pkg-oto-4',
    name: '1-to-1 Premium Coaching (4 Classes)',
    type: 'ONE_ON_ONE',
    stage: 'BEGINNER',
    totalClasses: 4,
    priceINR: 3000,
    admissionFeeINR: 0,
    priceUSD: 50,
    admissionFeeUSD: 0,
    priceAED: 130,
    admissionFeeAED: 0,
    priceMYR: 180,
    admissionFeeMYR: 0,
    tag: 'MOST POPULAR',
    tagline: 'Personalised | 60 Minutes',
    subtext: '100% Focus on Your Child • Tailored Plan for Faster Progress',
    description: '4 Personalised 1-on-1 coaching sessions (60 mins each) with dedicated FIDE rated coach.',
    features: [
      '4 Personalised 1-on-1 Sessions (60 mins)',
      '100% Focus & Custom Tailored Study Plan',
      'Live Interactive Zoom Classes & Recordings',
      'AIM Student Portal Access & Homework',
      'Weekly Tournaments & Progress Tracking'
    ],
    isActive: true,
  },
  {
    id: 'pkg-oto-8',
    name: '1-to-1 Premium Coaching (8 Classes)',
    type: 'ONE_ON_ONE',
    stage: 'INTERMEDIATE',
    totalClasses: 8,
    priceINR: 5600,
    admissionFeeINR: 0,
    priceUSD: 90,
    admissionFeeUSD: 0,
    priceAED: 240,
    admissionFeeAED: 0,
    priceMYR: 336,
    admissionFeeMYR: 0,
    tag: 'MOST POPULAR',
    tagline: 'Personalised | 60 Minutes',
    subtext: '100% Focus on Your Child • Tailored Plan for Faster Progress',
    description: '8 Personalised 1-on-1 coaching sessions (60 mins each) for rapid tactical & strategic improvement.',
    features: [
      '8 Personalised 1-on-1 Sessions (60 mins)',
      'Deep Game Analysis & Opening Repertoire',
      'Live Interactive Zoom Classes & Recordings',
      'AIM Student Portal Access & Homework',
      'Weekly Tournaments & Progress Tracking'
    ],
    isActive: true,
  },
  {
    id: 'pkg-oto-16',
    name: '1-to-1 Premium Coaching (16 Classes)',
    type: 'ONE_ON_ONE',
    stage: 'ADVANCED',
    totalClasses: 16,
    priceINR: 11200,
    admissionFeeINR: 0,
    priceUSD: 180,
    admissionFeeUSD: 0,
    priceAED: 420,
    admissionFeeAED: 0,
    priceMYR: 640,
    admissionFeeMYR: 0,
    tag: 'MOST POPULAR',
    tagline: 'Personalised | 60 Minutes',
    subtext: '100% Focus on Your Child • Tailored Plan for Faster Progress',
    description: '16 Personalised 1-on-1 coaching sessions (60 mins each) with comprehensive tournament prep.',
    features: [
      '16 Personalised 1-on-1 Sessions (60 mins)',
      'Advanced Positional & Endgame Mastery',
      'Live Interactive Zoom Classes & Recordings',
      'AIM Student Portal Access & Homework',
      'Weekly Tournaments & Progress Tracking'
    ],
    isActive: true,
  },
  {
    id: 'pkg-oto-24',
    name: '1-to-1 Premium Coaching (24 Classes)',
    type: 'ONE_ON_ONE',
    stage: 'ADVANCED',
    totalClasses: 24,
    priceINR: 16500,
    admissionFeeINR: 0,
    priceUSD: 250,
    admissionFeeUSD: 0,
    priceAED: 640,
    admissionFeeAED: 0,
    priceMYR: 912,
    admissionFeeMYR: 0,
    tag: 'MOST POPULAR',
    tagline: 'Personalised | 60 Minutes',
    subtext: '100% Focus on Your Child • Tailored Plan for Faster Progress',
    description: '24 Personalised 1-on-1 coaching sessions (60 mins each) for master preparation and rating milestones.',
    features: [
      '24 Personalised 1-on-1 Sessions (60 mins)',
      'Full Grandmaster Preparation & Repertoire',
      'Live Interactive Zoom Classes & Recordings',
      'AIM Student Portal Access & Homework',
      'Weekly Tournaments & Progress Tracking'
    ],
    isActive: true,
  },

  // --- BUDDY COACHING (MAX 2 STUDENTS) ---
  {
    id: 'pkg-buddy-4',
    name: 'Buddy Coaching (4 Classes)',
    type: 'BUDDY',
    stage: 'BEGINNER',
    totalClasses: 4,
    priceINR: 2200,
    admissionFeeINR: 0,
    priceUSD: 35,
    admissionFeeUSD: 0,
    priceAED: 95,
    admissionFeeAED: 0,
    tag: 'SEMI-PRIVATE',
    tagline: 'Semi-Private (Max 2) | 60 Minutes',
    subtext: 'Learn Together, Grow Together • Best for Siblings & Friends',
    description: '4 Semi-Private Coaching Sessions for 2 students (60 minutes each). Learn together with sibling or friend.',
    features: [
      '4 Semi-Private Sessions (Max 2 Students)',
      '60 Minutes Live Interactive Zoom Classes',
      'Learn Together & Healthy Friendly Sparring',
      'Class Recordings After Each Session',
      'AIM Student Portal Access & Homework'
    ],
    isActive: true,
  },
  {
    id: 'pkg-buddy-8',
    name: 'Buddy Coaching (8 Classes)',
    type: 'BUDDY',
    stage: 'INTERMEDIATE',
    totalClasses: 8,
    priceINR: 4200,
    admissionFeeINR: 0,
    priceUSD: 65,
    admissionFeeUSD: 0,
    priceAED: 195,
    admissionFeeAED: 0,
    tag: 'SEMI-PRIVATE',
    tagline: 'Semi-Private (Max 2) | 60 Minutes',
    subtext: 'Learn Together, Grow Together • Best for Siblings & Friends',
    description: '8 Semi-Private Coaching Sessions for 2 students (60 minutes each).',
    features: [
      '8 Semi-Private Sessions (Max 2 Students)',
      '60 Minutes Live Interactive Zoom Classes',
      'Interactive Tactics & Strategy Drills',
      'Class Recordings After Each Session',
      'AIM Student Portal Access & Homework'
    ],
    isActive: true,
  },
  {
    id: 'pkg-buddy-16',
    name: 'Buddy Coaching (16 Classes)',
    type: 'BUDDY',
    stage: 'ADVANCED',
    totalClasses: 16,
    priceINR: 7900,
    admissionFeeINR: 0,
    priceUSD: 120,
    admissionFeeUSD: 0,
    priceAED: 370,
    admissionFeeAED: 0,
    tag: 'SEMI-PRIVATE',
    tagline: 'Semi-Private (Max 2) | 60 Minutes',
    subtext: 'Learn Together, Grow Together • Best for Siblings & Friends',
    description: '16 Semi-Private Coaching Sessions for 2 students (60 minutes each).',
    features: [
      '16 Semi-Private Sessions (Max 2 Students)',
      '60 Minutes Live Interactive Zoom Classes',
      'Advanced Strategy & Tactical Puzzles',
      'Class Recordings After Each Session',
      'Weekly Tournaments & Puzzle Competitions'
    ],
    isActive: true,
  },
  {
    id: 'pkg-buddy-24',
    name: 'Buddy Coaching (24 Classes)',
    type: 'BUDDY',
    stage: 'ADVANCED',
    totalClasses: 24,
    priceINR: 11500,
    admissionFeeINR: 0,
    priceUSD: 170,
    admissionFeeUSD: 0,
    priceAED: 565,
    admissionFeeAED: 0,
    tag: 'SEMI-PRIVATE',
    tagline: 'Semi-Private (Max 2) | 60 Minutes',
    subtext: 'Learn Together, Grow Together • Best for Siblings & Friends',
    description: '24 Semi-Private Coaching Sessions for 2 students (60 minutes each).',
    features: [
      '24 Semi-Private Sessions (Max 2 Students)',
      '60 Minutes Live Interactive Zoom Classes',
      'Complete Mastery Curriculum & Tournament Prep',
      'Class Recordings After Each Session',
      'Weekly Tournaments & Progress Tracking'
    ],
    isActive: true,
  },

  // --- GROUP CLASSES (BEGINNER, INTERMEDIATE & ADVANCED) ---
  {
    id: 'pkg-group-beginner-4',
    name: 'Beginner Level - Weekly 1 Class (4 Classes / Month)',
    type: 'GROUP',
    stage: 'BEGINNER',
    totalClasses: 4,
    priceINR: 800,
    admissionFeeINR: 0,
    priceUSD: 15,
    admissionFeeUSD: 5,
    priceAED: 60,
    admissionFeeAED: 0,
    tag: 'BEGINNER LEVEL',
    tagline: 'Weekly 1 Class | 4 Classes Per Month',
    subtext: 'Option 1 • Beginner Level • ₹800/month (Diwali Offer: No Admission Fee)',
    description: 'Weekly 1 Class (4 Classes Per Month) structured foundation chess training for Beginner Level students. Level-matched batch.',
    features: [
      'Option 1: Weekly 1 Class (4 Classes Per Month)',
      'Weekly Student Portal Tournament',
      'AIM Rating Development',
      'Portal Practice & Learning Support',
      'Level-Matched Batch • Live Interactive Zoom'
    ],
    isActive: true,
  },
  {
    id: 'pkg-group-beginner-8',
    name: 'Beginner Level - Weekly 2 Classes (8 Classes / Month)',
    type: 'GROUP',
    stage: 'BEGINNER',
    totalClasses: 8,
    priceINR: 1500,
    admissionFeeINR: 0,
    priceUSD: 25,
    admissionFeeUSD: 5,
    priceAED: 110,
    admissionFeeAED: 0,
    tag: 'BEGINNER LEVEL',
    tagline: 'Weekly 2 Classes | 8 Classes Per Month',
    subtext: 'Option 2 • Beginner Level • ₹1,500/month (Diwali Offer: No Admission Fee)',
    description: 'Weekly 2 Classes (8 Classes Per Month) structured foundation chess training for Beginner Level students. Level-matched batch.',
    features: [
      'Option 2: Weekly 2 Classes (8 Classes Per Month)',
      'Weekly Student Portal Tournament',
      'AIM Rating Development',
      'Portal Practice & Learning Support',
      'Level-Matched Batch • Live Interactive Zoom'
    ],
    isActive: true,
  },
  {
    id: 'pkg-group-inter-4',
    name: 'Intermediate & Advanced - Weekly 1 Class (4 Classes / Month)',
    type: 'GROUP',
    stage: 'INTERMEDIATE',
    totalClasses: 4,
    priceINR: 900,
    admissionFeeINR: 0,
    priceUSD: 18,
    admissionFeeUSD: 5,
    priceAED: 60,
    admissionFeeAED: 0,
    tag: 'INTERMEDIATE & ADVANCED',
    tagline: 'Weekly 1 Class | 4 Classes Per Month',
    subtext: 'Option 1 • Intermediate & Advanced • ₹900/month (Diwali Offer: No Admission Fee)',
    description: 'Weekly 1 Class (4 Classes Per Month) tactical & positional training for Intermediate & Advanced students. Level-matched batch.',
    features: [
      'Option 1: Weekly 1 Class (4 Classes Per Month)',
      'Weekly Student Portal Tournament',
      'AIM Rating Development',
      'Portal Practice & Learning Support',
      'Level-Matched Batch • Live Interactive Zoom'
    ],
    isActive: true,
  },
  {
    id: 'pkg-group-inter-8',
    name: 'Intermediate & Advanced - Weekly 2 Classes (8 Classes / Month)',
    type: 'GROUP',
    stage: 'INTERMEDIATE',
    totalClasses: 8,
    priceINR: 1700,
    admissionFeeINR: 0,
    priceUSD: 30,
    admissionFeeUSD: 5,
    priceAED: 110,
    admissionFeeAED: 0,
    tag: 'INTERMEDIATE & ADVANCED',
    tagline: 'Weekly 2 Classes | 8 Classes Per Month',
    subtext: 'Option 2 • Intermediate & Advanced • ₹1,700/month (Diwali Offer: No Admission Fee)',
    description: 'Weekly 2 Classes (8 Classes Per Month) tactical & positional training for Intermediate & Advanced students. Level-matched batch.',
    features: [
      'Option 2: Weekly 2 Classes (8 Classes Per Month)',
      'Weekly Student Portal Tournament',
      'AIM Rating Development',
      'Portal Practice & Learning Support',
      'Level-Matched Batch • Live Interactive Zoom'
    ],
    isActive: true,
  },
  {
    id: 'pkg-group-16',
    name: 'Group Coaching - Complete Level Program (16 Classes)',
    type: 'GROUP',
    stage: 'INTERMEDIATE',
    totalClasses: 16,
    priceINR: 3200,
    admissionFeeINR: 0,
    priceUSD: 55,
    admissionFeeUSD: 0,
    priceAED: 200,
    admissionFeeAED: 0,
    onlyCountries: ['UAE'],
    tag: 'POPULAR COURSE',
    tagline: '16 Classes | Comprehensive Level Program',
    subtext: '16 Group Classes • Full Level Curriculum • AED 200',
    description: '16 interactive group sessions (Max 4 students) covering comprehensive level tactics, strategy, and opening repertoire.',
    features: [
      '16 Interactive Group Sessions (Max 4 Students)',
      '60 Minutes Live Interactive Classes',
      'Structured Level Curriculum & Analysis',
      'Student Portal Access & Homework Drills',
      'Regular Tournament Play & Progress Reports'
    ],
    isActive: true,
  },
  {
    id: 'pkg-group-24',
    name: 'Group Coaching - Full Course Program (24 Classes)',
    type: 'GROUP',
    stage: 'BEGINNER',
    totalClasses: 24,
    priceINR: 4500,
    admissionFeeINR: 0,
    priceUSD: 80,
    admissionFeeUSD: 0,
    priceAED: 285,
    admissionFeeAED: 0,
    onlyCountries: ['UAE'],
    tag: 'BEST VALUE',
    tagline: '24 Classes | Full Level Program',
    subtext: '24 Group Classes • Complete Milestone Curriculum • AED 285',
    description: '24 interactive group sessions (Max 4 students) for comprehensive mastery, regular tournaments, and level certificate completion.',
    features: [
      '24 Interactive Group Sessions (Max 4 Students)',
      '60 Minutes Live Interactive Classes',
      'Complete Level-Wise Foundation & Strategy',
      'Weekly Portal Tournaments & Rating Milestones',
      'Official Level Completion Certificate'
    ],
    isActive: true,
  },

  // --- MALAYSIA SMALL GROUP CHESS COACHING (2-4 STUDENTS PER BATCH) ---
  {
    id: 'pkg-group-myr-8',
    name: 'Small Group Coaching - Silver (8 Sessions)',
    type: 'GROUP',
    stage: 'BEGINNER',
    totalClasses: 8,
    priceINR: 1500,
    admissionFeeINR: 0,
    priceUSD: 30,
    admissionFeeUSD: 0,
    priceAED: 110,
    admissionFeeAED: 0,
    priceMYR: 130,
    admissionFeeMYR: 0,
    onlyCountries: ['Malaysia'],
    tag: 'SILVER',
    tagline: '8 Sessions | RM 16.25 / session',
    subtext: 'Small Group (2-4 Students) • Silver • RM 130',
    description: '8 interactive small group sessions (2-4 students per batch) with expert coaching, interactive learning, assignments & puzzles.',
    features: [
      '8 Small Group Sessions (2-4 Students)',
      'Expert Coaching & Interactive Learning',
      'Assignments & Puzzles Included',
      'Student Portal Access & Weekly Tournaments',
      'No Admission Fee'
    ],
    isActive: true,
  },
  {
    id: 'pkg-group-myr-16',
    name: 'Small Group Coaching - Gold (16 Sessions)',
    type: 'GROUP',
    stage: 'INTERMEDIATE',
    totalClasses: 16,
    priceINR: 3000,
    admissionFeeINR: 0,
    priceUSD: 58,
    admissionFeeUSD: 0,
    priceAED: 200,
    admissionFeeAED: 0,
    priceMYR: 250,
    admissionFeeMYR: 0,
    onlyCountries: ['Malaysia'],
    tag: 'GOLD • 10% DISCOUNT',
    tagline: '16 Sessions | RM 15.63 / session',
    subtext: 'Small Group (2-4 Students) • Gold • RM 250',
    description: '16 interactive small group sessions (2-4 students per batch) with 10% discount, expert coaching, interactive learning, and assignments.',
    features: [
      '16 Small Group Sessions (2-4 Students)',
      '10% Discount (RM 15.63 / session)',
      'Expert Coaching & Interactive Learning',
      'Assignments & Puzzles Included',
      'No Admission Fee'
    ],
    isActive: true,
  },
  {
    id: 'pkg-group-myr-24',
    name: 'Small Group Coaching - Diamond (24 Sessions)',
    type: 'GROUP',
    stage: 'ADVANCED',
    totalClasses: 24,
    priceINR: 4500,
    admissionFeeINR: 0,
    priceUSD: 85,
    admissionFeeUSD: 0,
    priceAED: 285,
    admissionFeeAED: 0,
    priceMYR: 370,
    admissionFeeMYR: 0,
    onlyCountries: ['Malaysia'],
    tag: 'DIAMOND • 15% DISCOUNT',
    tagline: '24 Sessions | RM 15.42 / session',
    subtext: 'Small Group (2-4 Students) • Diamond • RM 370',
    description: '24 interactive small group sessions (2-4 students per batch) with 15% discount, expert coaching, interactive learning, and assignments.',
    features: [
      '24 Small Group Sessions (2-4 Students)',
      '15% Discount (RM 15.42 / session)',
      'Expert Coaching & Interactive Learning',
      'Assignments & Puzzles Included',
      'No Admission Fee'
    ],
    isActive: true,
  },
];

export async function GET() {
  try {
    const packages = await prisma.coursePackage.findMany({
      where: { isActive: true },
      orderBy: { priceINR: 'asc' },
    });

    if (!packages || packages.length === 0) {
      return NextResponse.json({ packages: DEFAULT_PACKAGES, isDefault: true });
    }

    // Merge in any missing AED fields if database records were saved earlier without AED fields
    const mergedPackages = packages.map((pkg: any) => {
      const defaultMatch = DEFAULT_PACKAGES.find((d) => d.id === pkg.id || (d.name === pkg.name && d.type === pkg.type));
      return {
        ...pkg,
        priceAED: (pkg as any).priceAED || defaultMatch?.priceAED || (pkg.priceUSD ? Math.round(pkg.priceUSD * 3.67) : 60),
        admissionFeeAED: (pkg as any).admissionFeeAED ?? (defaultMatch?.admissionFeeAED || 0),
        priceMYR: (pkg as any).priceMYR || (defaultMatch as any)?.priceMYR || (pkg.priceUSD ? Math.round(pkg.priceUSD * 4.4) : 130),
        admissionFeeMYR: (pkg as any).admissionFeeMYR ?? ((defaultMatch as any)?.admissionFeeMYR || 0),
        onlyCountries: (defaultMatch as any)?.onlyCountries,
        tag: defaultMatch?.tag,
        tagline: defaultMatch?.tagline,
        subtext: defaultMatch?.subtext,
      };
    });

    return NextResponse.json({ packages: mergedPackages, isDefault: false });
  } catch (error: any) {
    console.error('Error fetching packages:', error);
    // Fallback to defaults on error
    return NextResponse.json({ packages: DEFAULT_PACKAGES, isDefault: true });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
    }

    const body = await req.json();
    const { name, type, stage, totalClasses, priceINR, admissionFeeINR, priceUSD, admissionFeeUSD, priceAED, admissionFeeAED, description, features } = body;

    if (!name || !totalClasses || priceINR === undefined) {
      return NextResponse.json({ error: 'Missing required package fields' }, { status: 400 });
    }

    const defaultAdmissionFeeINR = (type || 'GROUP') === 'GROUP' ? 300 : 0;
    const defaultAdmissionFeeUSD = (type || 'GROUP') === 'GROUP' ? 5 : 0;

    const newPackage = await prisma.coursePackage.create({
      data: {
        name,
        type: type || 'GROUP',
        stage: stage || 'BEGINNER',
        totalClasses: parseInt(totalClasses, 10),
        priceINR: parseFloat(priceINR),
        admissionFeeINR: parseFloat(admissionFeeINR !== undefined ? admissionFeeINR : defaultAdmissionFeeINR),
        priceUSD: parseFloat(priceUSD || 0),
        admissionFeeUSD: parseFloat(admissionFeeUSD !== undefined ? admissionFeeUSD : defaultAdmissionFeeUSD),
        priceAED: parseFloat(priceAED || (priceUSD ? String(Math.round(parseFloat(priceUSD) * 3.67)) : '99')),
        admissionFeeAED: parseFloat(admissionFeeAED || 0),
        description,
        features: features || [],
        isActive: true,
      },
    });

    return NextResponse.json({ success: true, package: newPackage });
  } catch (error: any) {
    console.error('Error creating package:', error);
    return NextResponse.json({ error: error.message || 'Failed to create package' }, { status: 500 });
  }
}

