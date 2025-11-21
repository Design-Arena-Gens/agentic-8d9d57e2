'use client';

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type Ride = {
  id: number;
  owner: string;
  title: string;
  type: "car" | "bike";
  year: number;
  imageUrl: string;
  location: {
    label: string;
    lat?: number;
    lng?: number;
    meetupSpot?: string;
  };
  specs: {
    engine: string;
    power: string;
    drivetrain: string;
    weight?: string;
    topSpeed?: string;
  };
  mods: string[];
  story: string;
  socials?: string[];
  media?: string[];
  createdAt: string;
};

type Meetup = {
  id: number;
  title: string;
  date: string;
  time: string;
  vibe: string;
  hosts: string;
  location: string;
  lat?: number;
  lng?: number;
  description: string;
  featuredRides: string[];
};

const initialRides: Ride[] = [
  {
    id: 1,
    owner: "Maya Chen",
    title: "Widebody GR Supra",
    type: "car",
    year: 2021,
    imageUrl:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1600&q=80",
    location: {
      label: "Austin, TX",
      meetupSpot: "Circuit of the Americas – Lot H",
      lat: 30.1346,
      lng: -97.6405,
    },
    specs: {
      engine: "B58 3.0L Inline-6",
      power: "585 hp / 520 lb-ft",
      drivetrain: "RWD + E-LSD",
      weight: "3,280 lb",
      topSpeed: "177 mph",
    },
    mods: [
      "HKS GT2 Twin Turbo upgrade",
      "Fortune Auto 500 coilovers",
      "AIM PDM-32 cluster swap",
      "Velossatech carbon aero kit",
    ],
    story:
      "Built for hill-climbs and track days. Maya dialed in the Supra for balance—boost by gear maps, ethanol mix tunes, and a focus on consistent lap times over peak numbers.",
    socials: ["@maya.grsupra"],
    media: [
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1600&q=80",
    ],
    createdAt: "Joined 3 days ago",
  },
  {
    id: 2,
    owner: "Diego Alvarez",
    title: "Turbo K-swapped EG Civic",
    type: "car",
    year: 1995,
    imageUrl:
      "https://images.unsplash.com/photo-1555215820-40c48e6f8656?auto=format&fit=crop&w=1600&q=80",
    location: {
      label: "Los Angeles, CA",
      meetupSpot: "Angels Crest Cruise-In",
      lat: 34.2322,
      lng: -118.2368,
    },
    specs: {
      engine: "K24A2 w/ Precision 6466",
      power: "712 whp / 520 lb-ft",
      drivetrain: "FWD + Quaife LSD",
      weight: "2,340 lb",
    },
    mods: [
      "Full roll cage + bucket seats",
      "Hondata KPro V4 flex-fuel",
      "Wilwood big brake kit",
      "StopTech 2-piece rotors",
    ],
    story:
      "Street sleeper that still traps 150 mph. Diego kept the OEM Milano Red paint but went deep on chassis reinforcement to make the power actually usable on canyon runs.",
    socials: ["@boostedeg9"],
    createdAt: "Joined 1 week ago",
  },
  {
    id: 3,
    owner: "Riley Morgan",
    title: "Ducati Panigale V4 S Track Edition",
    type: "bike",
    year: 2023,
    imageUrl:
      "https://images.unsplash.com/photo-1518552781881-effb7f3ff003?auto=format&fit=crop&w=1600&q=80",
    location: {
      label: "Charlotte, NC",
      meetupSpot: "CMP Track Weekend Paddock",
      lat: 34.4043,
      lng: -80.6669,
    },
    specs: {
      engine: "1,103cc Desmosedici Stradale",
      power: "214 hp / 91.5 lb-ft",
      drivetrain: "Ducati Quick Shift EVO 2",
      weight: "381 lb (dry)",
      topSpeed: "190+ mph",
    },
    mods: [
      "Akrapovič full titanium exhaust",
      "SC Project carbon winglets",
      "TTX36 GP rear shock",
      "Rapid Bike Evo tuning module",
    ],
    story:
      "Riley campaigns the bike in club GP. Currently chasing a sub 1:35 lap at CMP with lightweight carbon wheels and a bespoke aero package from a local composites shop.",
    socials: ["@riley.2wheels"],
    media: [
      "https://images.unsplash.com/photo-1518552781881-effb7f3ff003?auto=format&fit=crop&w=1600&q=80",
    ],
    createdAt: "Joined 2 weeks ago",
  },
];

const initialMeetups: Meetup[] = [
  {
    id: 1,
    title: "Night Shift Garage Sessions",
    date: "May 18, 2024",
    time: "7:30 PM",
    vibe: "Dyno pulls + build breakdowns",
    hosts: "Boost Syndicate x Night Shift Tuning",
    location: "Night Shift HQ, Austin, TX",
    lat: 30.2747,
    lng: -97.7404,
    description:
      "Open bay dyno session and pro detailing clinic. Bring your build sheet, snap feature shots, and swap tunes with the crew. Food trucks roll in at 8.",
    featuredRides: ["Widebody GR Supra", "Turbo K-swapped EG Civic"],
  },
  {
    id: 2,
    title: "Sunrise Canyon Cruise",
    date: "May 26, 2024",
    time: "6:00 AM",
    vibe: "Early morning pace line + photo ops",
    hosts: "Angel Crest Drivers Club",
    location: "Shell Station meetup, La Cañada, CA",
    lat: 34.2043,
    lng: -118.206,
    description:
      "60-mile run with regroup points and a drone squad shooting rolling coverage. Mandatory safety brief before rollout.",
    featuredRides: ["Turbo K-swapped EG Civic"],
  },
  {
    id: 3,
    title: "Trackside Bikes & Coffee",
    date: "June 2, 2024",
    time: "8:00 AM",
    vibe: "Two-wheel tech talk + suspension tuning",
    hosts: "Queen City Moto Club",
    location: "Charlotte Motor Speedway infield",
    lat: 35.3556,
    lng: -80.6808,
    description:
      "Suspension baseline clinic, pro photo booth, and on-site lap coaching for intermediate riders. Camping optional Saturday night.",
    featuredRides: ["Ducati Panigale V4 S Track Edition"],
  },
];

function getMapPreview(lat?: number, lng?: number, zoom = 12) {
  if (typeof lat !== "number" || typeof lng !== "number") return null;
  const base = "https://staticmap.openstreetmap.de/staticmap.php";
  const params = new URLSearchParams({
    center: `${lat},${lng}`,
    zoom: String(zoom),
    size: "600x300",
    markers: `${lat},${lng},red-pushpin`,
  });
  return `${base}?${params.toString()}`;
}

export default function Home() {
  const [rides, setRides] = useState(initialRides);
  const [selectedType, setSelectedType] = useState<"all" | "car" | "bike">(
    "all",
  );
  const [rideForm, setRideForm] = useState({
    owner: "",
    title: "",
    type: "car",
    year: "",
    imageUrl: "",
    engine: "",
    power: "",
    drivetrain: "",
    weight: "",
    topSpeed: "",
    mods: "",
    location: "",
    meetupSpot: "",
    lat: "",
    lng: "",
    story: "",
    socials: "",
  });
  const [meetups, setMeetups] = useState(initialMeetups);
  const [meetupForm, setMeetupForm] = useState({
    title: "",
    date: "",
    time: "",
    vibe: "",
    hosts: "",
    location: "",
    lat: "",
    lng: "",
    description: "",
    featuredRides: "",
  });

  const filteredRides = useMemo(() => {
    if (selectedType === "all") return rides;
    return rides.filter((ride) => ride.type === selectedType);
  }, [rides, selectedType]);

  const crewSpotlight = useMemo(
    () =>
      rides
        .slice()
        .sort((a, b) => a.owner.localeCompare(b.owner))
        .slice(0, 5),
    [rides],
  );

  function handleRideChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setRideForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleMeetupChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = event.target;
    setMeetupForm((prev) => ({ ...prev, [name]: value }));
  }

  function resetRideForm() {
    setRideForm({
      owner: "",
      title: "",
      type: "car",
      year: "",
      imageUrl: "",
      engine: "",
      power: "",
      drivetrain: "",
      weight: "",
      topSpeed: "",
      mods: "",
      location: "",
      meetupSpot: "",
      lat: "",
      lng: "",
      story: "",
      socials: "",
    });
  }

  function resetMeetupForm() {
    setMeetupForm({
      title: "",
      date: "",
      time: "",
      vibe: "",
      hosts: "",
      location: "",
      lat: "",
      lng: "",
      description: "",
      featuredRides: "",
    });
  }

  function handleRideSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rideForm.owner || !rideForm.title) {
      return;
    }

    const mods = rideForm.mods
      .split(",")
      .map((mod) => mod.trim())
      .filter(Boolean);
    const socials = rideForm.socials
      .split(",")
      .map((handle) => handle.trim())
      .filter(Boolean);

    const parsedLat = Number.parseFloat(rideForm.lat);
    const parsedLng = Number.parseFloat(rideForm.lng);

    const newRide: Ride = {
      id: Date.now(),
      owner: rideForm.owner,
      title: rideForm.title,
      type: rideForm.type === "bike" ? "bike" : "car",
      year: rideForm.year ? Number.parseInt(rideForm.year) : new Date().getFullYear(),
      imageUrl:
        rideForm.imageUrl ||
        "https://images.unsplash.com/photo-1517271710308-aa99f1519490?auto=format&fit=crop&w=1600&q=80",
      location: {
        label: rideForm.location || "Somewhere on the map",
        meetupSpot: rideForm.meetupSpot || undefined,
        lat: Number.isFinite(parsedLat) ? parsedLat : undefined,
        lng: Number.isFinite(parsedLng) ? parsedLng : undefined,
      },
      specs: {
        engine: rideForm.engine || "Custom build",
        power: rideForm.power || "TBD",
        drivetrain: rideForm.drivetrain || "TBD",
        weight: rideForm.weight || undefined,
        topSpeed: rideForm.topSpeed || undefined,
      },
      mods: mods.length ? mods : ["Dialed in details coming soon"],
      story:
        rideForm.story ||
        "This build is fresh—drop a comment at the next meetup to get the full breakdown.",
      socials: socials.length ? socials : undefined,
      createdAt: "Just added",
    };

    setRides((prev) => [newRide, ...prev]);
    resetRideForm();
  }

  function handleMeetupSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!meetupForm.title || !meetupForm.date || !meetupForm.location) {
      return;
    }

    const parsedLat = Number.parseFloat(meetupForm.lat);
    const parsedLng = Number.parseFloat(meetupForm.lng);

    const newMeetup: Meetup = {
      id: Date.now(),
      title: meetupForm.title,
      date: meetupForm.date,
      time: meetupForm.time || "TBA",
      vibe: meetupForm.vibe || "Open format",
      hosts: meetupForm.hosts || "Community driven",
      location: meetupForm.location,
      lat: Number.isFinite(parsedLat) ? parsedLat : undefined,
      lng: Number.isFinite(parsedLng) ? parsedLng : undefined,
      description:
        meetupForm.description ||
        "Drop a pin, bring your crew, and let's make it official.",
      featuredRides: meetupForm.featuredRides
        .split(",")
        .map((ride) => ride.trim())
        .filter(Boolean),
    };

    setMeetups((prev) => [newMeetup, ...prev]);
    resetMeetupForm();
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(255,104,52,0.2),_transparent_50%)]" />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 md:px-10 lg:px-12">
        <header className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-2xl md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div className="flex flex-col gap-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
              Garage-to-Track Network
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
              Torque Circle is where car guys, bike junkies, and track rats
              drop their builds, share specs, and plan the next meetup.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Showcase your ride, document every mod, and pinpoint meetup spots
              across the map. This is the hangout for gearheads who live for the
              late-night wrench sessions and sunrise canyon runs.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {["Car builds", "Moto fam", "Dyno charts", "Meetup map"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm text-white/80"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                type="button"
                className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900 transition hover:scale-105 hover:bg-orange-200"
                onClick={() => setSelectedType("all")}
              >
                Explore the Garage
              </button>
              <Link
                href="#add-your-ride"
                className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-orange-300 hover:text-orange-200"
              >
                Drop Your Build Sheet
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/40 p-6">
            <div className="grid grid-cols-2 gap-3 text-sm text-white/80">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-semibold text-orange-200">2.4k</p>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Members Live
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-semibold text-orange-200">148</p>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Builds Featured
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-semibold text-orange-200">36</p>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Meets This Month
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-2xl font-semibold text-orange-200">12</p>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  Cities Synced
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-dashed border-orange-400/60 bg-orange-500/10 p-5 text-sm text-white/80">
              <p className="font-semibold text-orange-200">
                Featured garage drop:
              </p>
              <p className="mt-2 text-white/80">
                Maya&apos;s Supra dyno tune download + full parts list now live
                for members. Catch the stream Thursday at 8 PM CST.
              </p>
            </div>
          </div>
        </header>

        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-white md:text-3xl">
              The Garage Feed
            </h2>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1">
              {(["all", "car", "bike"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`rounded-full px-4 py-1.5 text-sm capitalize transition ${
                    selectedType === type
                      ? "bg-white text-neutral-900"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {type === "all" ? "All builds" : `${type}s`}
                </button>
              ))}
            </div>
          </div>
          <p className="max-w-2xl text-sm text-white/60">
            Scroll the latest rides dropping specs, dyno sheets, and mods. Share
            your own, or save builds you want to see at the next meetup.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredRides.map((ride) => {
              const rideMapUrl = getMapPreview(
                ride.location.lat,
                ride.location.lng,
                13,
              );
              return (
                <article
                  key={ride.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-orange-300/80 hover:bg-white/10"
                >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={ride.imageUrl}
                    alt={ride.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1280px) 35vw, (min-width: 768px) 45vw, 90vw"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/80">
                    <span>{ride.type === "car" ? "Car build" : "Moto build"}</span>
                    <span className="text-white/50">•</span>
                    <span>{ride.year}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-6 p-6 md:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {ride.title}
                      </h3>
                      <p className="text-sm text-white/60">
                        Posted by {ride.owner} · {ride.createdAt}
                      </p>
                    </div>
                    <span className="rounded-full border border-orange-300/50 bg-orange-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-orange-200">
                      {ride.location.label}
                    </span>
                  </div>

                  <div className="grid gap-4 text-sm text-white/80">
                    <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
                          Engine
                        </p>
                        <p>{ride.specs.engine}</p>
                      </div>
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
                          Power
                        </p>
                        <p>{ride.specs.power}</p>
                      </div>
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
                          Drivetrain
                        </p>
                        <p>{ride.specs.drivetrain}</p>
                      </div>
                      {ride.specs.topSpeed ? (
                        <div>
                          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
                            Top Speed
                          </p>
                          <p>{ride.specs.topSpeed}</p>
                        </div>
                      ) : null}
                    </div>

                    <div>
                      <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/40">
                        Mods in Play
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {ride.mods.map((mod) => (
                          <li
                            key={mod}
                            className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-wider text-white/70"
                          >
                            {mod}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white/70">
                      {ride.story}
                    </p>

                    {ride.socials?.length ? (
                      <div className="flex flex-wrap items-center gap-2">
                        {ride.socials.map((social) => (
                          <Link
                            key={social}
                            href={`https://instagram.com/${social.replace("@", "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/70 transition hover:border-orange-200 hover:text-orange-200"
                          >
                            {social}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {ride.location.meetupSpot || ride.location.lat ? (
                    <div className="rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white/70">
                      <p className="flex flex-wrap items-center gap-2 font-semibold text-orange-200">
                        Meetup Spot Locked
                      </p>
                      {ride.location.meetupSpot ? (
                        <p className="mt-2">{ride.location.meetupSpot}</p>
                      ) : null}
                    {rideMapUrl ? (
                      <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
                        <div className="relative h-36 w-full">
                          <Image
                            src={rideMapUrl}
                            alt={`Map preview of ${ride.location.label}`}
                            fill
                            className="object-cover"
                            sizes="(min-width: 1024px) 35vw, (min-width: 768px) 45vw, 90vw"
                          />
                        </div>
                      </div>
                    ) : null}
                      <Link
                        href={`https://maps.google.com/?q=${encodeURIComponent(
                          ride.location.meetupSpot || ride.location.label,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-orange-200"
                      >
                        Open in Maps →
                      </Link>
                    </div>
                  ) : null}
                </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="add-your-ride"
          className="grid gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-orange-500/20 via-black/60 to-black/80 p-10 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="flex flex-col gap-6 text-white">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-white/80">
              Drop Your Specs
            </span>
            <h2 className="text-3xl font-semibold leading-tight">
              Share your build sheet, dyno charts, and the story that keeps you
              wrenching.
            </h2>
            <p className="text-white/70">
              Upload a hero shot (hosted anywhere), list the key mods, and pin
              your meetup spot so the crew knows where to link up. The feed
              updates instantly—perfect for showing off that freshly dialed
              setup.
            </p>
            <ul className="space-y-3 text-sm text-white/70">
              <li>• Tag your drivetrain and power numbers for quick sorting.</li>
              <li>• Add shop or tuner credits to shout out your crew.</li>
              <li>• Drop coordinates for your go-to meetup or canyon pull-off.</li>
            </ul>
          </div>
          <form
            onSubmit={handleRideSubmit}
            className="grid gap-5 rounded-3xl border border-white/10 bg-black/40 p-6 text-sm text-white/80"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1">
                <span>Owner handle *</span>
                <input
                  name="owner"
                  value={rideForm.owner}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="e.g. Maya Chen"
                  required
                />
              </label>
              <label className="grid gap-1">
                <span>Build name *</span>
                <input
                  name="title"
                  value={rideForm.title}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="e.g. Widebody GR Supra"
                  required
                />
              </label>
              <label className="grid gap-1">
                <span>Vehicle type</span>
                <select
                  name="type"
                  value={rideForm.type}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                >
                  <option value="car">Car</option>
                  <option value="bike">Bike</option>
                </select>
              </label>
              <label className="grid gap-1">
                <span>Year</span>
                <input
                  name="year"
                  value={rideForm.year}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="2022"
                />
              </label>
            </div>
            <label className="grid gap-1">
              <span>Hero image URL</span>
              <input
                name="imageUrl"
                value={rideForm.imageUrl}
                onChange={handleRideChange}
                className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                placeholder="https://..."
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1">
                <span>Engine setup</span>
                <input
                  name="engine"
                  value={rideForm.engine}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="2JZ-GTE single turbo"
                />
              </label>
              <label className="grid gap-1">
                <span>Power numbers</span>
                <input
                  name="power"
                  value={rideForm.power}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="650 hp / 580 lb-ft"
                />
              </label>
              <label className="grid gap-1">
                <span>Drivetrain</span>
                <input
                  name="drivetrain"
                  value={rideForm.drivetrain}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="AWD, sequential"
                />
              </label>
              <label className="grid gap-1">
                <span>Weight / top speed</span>
                <input
                  name="weight"
                  value={rideForm.weight}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="3200 lb"
                />
              </label>
              <label className="grid gap-1">
                <span>Top speed</span>
                <input
                  name="topSpeed"
                  value={rideForm.topSpeed}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="190 mph"
                />
              </label>
            </div>
            <label className="grid gap-1">
              <span>Mod list (comma separated)</span>
              <textarea
                name="mods"
                value={rideForm.mods}
                onChange={handleRideChange}
                className="min-h-[90px] rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                placeholder="Coilovers, Big brake kit, ECU tune..."
              />
            </label>
            <label className="grid gap-1">
              <span>Story / highlights</span>
              <textarea
                name="story"
                value={rideForm.story}
                onChange={handleRideChange}
                className="min-h-[120px] rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                placeholder="Tell us how the build came together, what you're chasing next, or the wildest night in the garage."
              />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-1">
                <span>Base city / meetup zone</span>
                <input
                  name="location"
                  value={rideForm.location}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="Austin, TX"
                />
              </label>
              <label className="grid gap-1">
                <span>Favorite meetup spot</span>
                <input
                  name="meetupSpot"
                  value={rideForm.meetupSpot}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="Circuit of the Americas - Lot H"
                />
              </label>
              <label className="grid gap-1">
                <span>Latitude</span>
                <input
                  name="lat"
                  value={rideForm.lat}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="30.2672"
                />
              </label>
              <label className="grid gap-1">
                <span>Longitude</span>
                <input
                  name="lng"
                  value={rideForm.lng}
                  onChange={handleRideChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="-97.7431"
                />
              </label>
            </div>
            <label className="grid gap-1">
              <span>Social handles (comma separated)</span>
              <input
                name="socials"
                value={rideForm.socials}
                onChange={handleRideChange}
                className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                placeholder="@yourhandle, @buildcrew"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900 transition hover:scale-[1.02] hover:bg-orange-200"
            >
              Publish to the Garage
            </button>
          </form>
        </section>

        <section className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-10">
          <header className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
              Crew Radar
            </span>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Find wrench partners, camera crews, and co-drivers.
            </h2>
            <p className="max-w-3xl text-sm text-white/70">
              The spotlight is rolling through the community. Hit their socials,
              collab on the next build, or meet trackside to swap setup notes.
            </p>
          </header>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {crewSpotlight.map((ride) => (
              <div
                key={`crew-${ride.id}`}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-black/40 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-white/60">Build captain</p>
                    <p className="text-lg font-semibold text-white">
                      {ride.owner}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
                    {ride.type === "car" ? "Car crew" : "Moto crew"}
                  </span>
                </div>
                <p className="text-sm text-white/70">
                  Currently wrenching on{" "}
                  <span className="text-white font-semibold">{ride.title}</span>{" "}
                  out of <span className="text-white font-semibold">{ride.location.label}</span>.
                </p>
                <p className="text-xs uppercase tracking-[0.3em] text-orange-200">
                  Mods on deck
                </p>
                <ul className="text-sm text-white/70">
                  {ride.mods.slice(0, 3).map((mod) => (
                    <li key={`${ride.id}-${mod}`}>• {mod}</li>
                  ))}
                </ul>
                <Link
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    ride.location.label,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-200"
                >
                  Scope their zone →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section id="meetups" className="grid gap-8">
          <header className="flex flex-col gap-3">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/70">
              Meetup Matrix
            </span>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Lock in the next link-up
            </h2>
            <p className="max-w-2xl text-sm text-white/70">
              Cruise nights, track days, dyno sessions, or coffee & carb tuning.
              RSVP with a reaction, then pull up with a camera crew and snacks.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-2">
            {meetups.map((meetup) => {
              const meetupMapUrl = getMapPreview(meetup.lat, meetup.lng, 11);
              return (
                <article
                  key={meetup.id}
                  className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-orange-300/80 hover:bg-white/10"
                >
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-white/70">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                      {meetup.vibe}
                    </p>
                    <h3 className="text-xl font-semibold text-white">
                      {meetup.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
                    {meetup.time}
                  </span>
                </div>
                <p className="text-sm text-white/70">{meetup.description}</p>
                <div className="grid gap-3 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm text-white/70">
                  <p>
                    <span className="text-white/50">Date:</span> {meetup.date}
                  </p>
                  <p>
                    <span className="text-white/50">Location:</span>{" "}
                    {meetup.location}
                  </p>
                  <p>
                    <span className="text-white/50">Hosts:</span>{" "}
                    {meetup.hosts}
                  </p>
                  {meetup.featuredRides.length ? (
                    <p>
                      <span className="text-white/50">Featured builds:</span>{" "}
                      {meetup.featuredRides.join(", ")}
                    </p>
                  ) : null}
                </div>
                {meetupMapUrl ? (
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <div className="relative h-48 w-full">
                      <Image
                        src={meetupMapUrl}
                        alt={`Meetup location for ${meetup.title}`}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 45vw, (min-width: 768px) 50vw, 90vw"
                      />
                    </div>
                  </div>
                ) : null}
                <Link
                  href={`https://maps.google.com/?q=${encodeURIComponent(meetup.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-200"
                >
                  Open navigation →
                </Link>
                </article>
              );
            })}
          </div>

          <div className="grid gap-6 rounded-3xl border border-white/10 bg-black/40 p-8 lg:grid-cols-[1fr_1fr]">
            <div className="flex flex-col gap-4 text-white">
              <h3 className="text-2xl font-semibold">
                Host the next meetup or cruise
              </h3>
              <p className="text-sm text-white/70">
                Drop the details, tag the vibe, and we&apos;ll broadcast it to
                the crew. Bonus points for lat/long so everyone can lock in the
                navigation straight from their dash.
              </p>
            </div>
            <form
              onSubmit={handleMeetupSubmit}
              className="grid gap-4 text-sm text-white/80"
            >
              <label className="grid gap-1">
                <span>Meetup name *</span>
                <input
                  name="title"
                  value={meetupForm.title}
                  onChange={handleMeetupChange}
                  required
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="Midnight Bay Cross"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-1">
                  <span>Date *</span>
                  <input
                    name="date"
                    value={meetupForm.date}
                    onChange={handleMeetupChange}
                    required
                    className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                    placeholder="June 10, 2024"
                  />
                </label>
                <label className="grid gap-1">
                  <span>Time</span>
                  <input
                    name="time"
                    value={meetupForm.time}
                    onChange={handleMeetupChange}
                    className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                    placeholder="7:00 PM"
                  />
                </label>
              </div>
              <label className="grid gap-1">
                <span>Vibe / format</span>
                <input
                  name="vibe"
                  value={meetupForm.vibe}
                  onChange={handleMeetupChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="Cruise + rollers, Track night, Dyno day..."
                />
              </label>
              <label className="grid gap-1">
                <span>Host squad</span>
                <input
                  name="hosts"
                  value={meetupForm.hosts}
                  onChange={handleMeetupChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="Your club or IG handle"
                />
              </label>
              <label className="grid gap-1">
                <span>Location *</span>
                <input
                  name="location"
                  value={meetupForm.location}
                  onChange={handleMeetupChange}
                  required
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="123 Race Park Blvd"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-1">
                  <span>Latitude</span>
                  <input
                    name="lat"
                    value={meetupForm.lat}
                    onChange={handleMeetupChange}
                    className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                    placeholder="34.0522"
                  />
                </label>
                <label className="grid gap-1">
                  <span>Longitude</span>
                  <input
                    name="lng"
                    value={meetupForm.lng}
                    onChange={handleMeetupChange}
                    className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                    placeholder="-118.2437"
                  />
                </label>
              </div>
              <label className="grid gap-1">
                <span>Featured builds (comma separated)</span>
                <input
                  name="featuredRides"
                  value={meetupForm.featuredRides}
                  onChange={handleMeetupChange}
                  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="Widebody GR Supra, Ducati Panigale V4 S"
                />
              </label>
              <label className="grid gap-1">
                <span>Description</span>
                <textarea
                  name="description"
                  value={meetupForm.description}
                  onChange={handleMeetupChange}
                  className="min-h-[100px] rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-white outline-none focus:border-orange-200"
                  placeholder="What’s the game plan? Rollout time, checkpoints, rules, afterparty details..."
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900 transition hover:scale-[1.02] hover:bg-orange-200"
              >
                Post meetup to the map
              </button>
            </form>
          </div>
        </section>
        <section className="grid gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-black/80 via-orange-500/10 to-black/80 p-10 text-white">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="text-3xl font-semibold">
              Stay synced with the community airwaves
            </h2>
            <p className="max-w-xl text-sm text-white/70">
              Weekly highlights, new garage drops, tuner AMAs, and location pins
              for the next caravan. Drop your email and we&apos;ll keep the
              signal strong.
            </p>
          </div>
          <form className="flex flex-col gap-3 text-sm text-white/80 md:flex-row">
            <input
              type="email"
              placeholder="you@garage.fm"
              className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none focus:border-orange-200"
              required
            />
            <button
              type="submit"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:scale-[1.02] hover:bg-orange-200"
            >
              Join the signal
            </button>
          </form>
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">
            No spam. Just torque-driven intel.
          </p>
        </section>
      </main>
    </div>
  );
}
