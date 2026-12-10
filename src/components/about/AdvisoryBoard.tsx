
"use client";

import { useState } from "react";
import type { ComponentType } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  BriefcaseBusiness,
  BookOpen,
  Globe2,
  Users,
} from "lucide-react";

// ============================================
// TYPESCRIPT INTERFACES
// ============================================

interface BoardMember {
  id: number;
  name: string;
  designation: string;
  image: string;
  category: string;
}

interface MemberCardProps {
  member: BoardMember;
  selected: boolean;
  onSelect: () => void;
}

interface ExpertiseArea {
  title: string;
  description: string;
  Icon: ComponentType<{
    size?: number;
    strokeWidth?: number;
  }>;
}

// ============================================
// ADVISORY BOARD MEMBERS
// ============================================

/* APRF's official profile lists no board members yet. Until it does, the
   page shows no names, portraits, designations or expertise areas (all of
   the data below is placeholder). Set to true once real profiles replace it. */
const PROFILES_PUBLISHED = false as boolean;

const boardMembers: BoardMember[] = [
  {
    id: 1,
    name: "Chairperson Placeholder",
    designation: "Chairperson",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&auto=format&fit=crop&q=85",
    category: "Board Leadership",
  },
  {
    id: 2,
    name: "Board Member 01",
    designation: "Advisory Board Member",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&auto=format&fit=crop&q=85",
    category: "Advisory Board",
  },
  {
    id: 3,
    name: "Board Member 02",
    designation: "Advisory Board Member",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&auto=format&fit=crop&q=85",
    category: "Advisory Board",
  },
  {
    id: 4,
    name: "Board Member 03",
    designation: "Advisory Board Member",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700&auto=format&fit=crop&q=85",
    category: "Advisory Board",
  },
  {
    id: 5,
    name: "Board Member 04",
    designation: "Advisory Board Member",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&auto=format&fit=crop&q=85",
    category: "Advisory Board",
  },
];

// ============================================
// EXPERTISE AREAS
// ============================================

const expertiseAreas: ExpertiseArea[] = [
  {
    title: "Academic & Research",
    description: "Research leadership and academic perspectives.",
    Icon: GraduationCap,
  },
  {
    title: "Policy & Governance",
    description: "Policy development and institutional guidance.",
    Icon: BriefcaseBusiness,
  },
  {
    title: "Knowledge & Publications",
    description: "Research communication and knowledge sharing.",
    Icon: BookOpen,
  },
  {
    title: "Global Perspectives",
    description: "International experience and development insights.",
    Icon: Globe2,
  },
];

// ============================================
// BOARD MEMBER CARD COMPONENT
// ============================================

function MemberCard({
  member,
  selected,
  onSelect,
}: MemberCardProps) {
  return (
    <motion.button
      type="button"
      className={`board-member-card ${selected ? "is-selected" : ""}`}
      onClick={onSelect}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.98 }}
      aria-pressed={selected}
    >
      <div className="board-member-image">
        <Image src={member.image} alt="Placeholder portrait" width={600} height={600} unoptimized />

        <span className="board-member-view">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="board-member-info">
        <span className="board-member-role">
          {member.designation}
        </span>

        <h3>{member.name}</h3>

        <span className="board-member-link">
          View profile <ArrowRight size={14} />
        </span>
      </div>
    </motion.button>
  );
}

// ============================================
// MAIN ADVISORY BOARD COMPONENT
// ============================================

export default function AdvisoryBoard() {
  const [selectedMember, setSelectedMember] =
    useState<BoardMember>(boardMembers[0]);

  const chairperson = boardMembers[0];
  const otherMembers = boardMembers.slice(1);

  return (
    <div className="advisory-board-page">

      {/* ======================================
          PAGE HERO
      ====================================== */}

      <section className="advisory-hero">
        <div className="container advisory-hero-inner">

          <motion.div
            className="advisory-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <span className="section-label">
              Our Advisory Board
            </span>

            <h1>
              Leadership and <span>Expertise</span>
            </h1>

            <p>
              Our advisory board comprises distinguished experts
              from diverse fields, providing strategic guidance
              to strengthen APRF&apos;s mission and impact.
            </p>

            <a
              href="#board-members"
              className="advisory-hero-button"
            >
              Meet the Board <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.div
            className="advisory-hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {PROFILES_PUBLISHED ? (
              <div className="advisory-hero-image-main">
                <Image
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1100&auto=format&fit=crop&q=85"
                  alt="Placeholder image representing a professional team meeting"
                  width={1100}
                  height={700}
                  unoptimized
                />
              </div>
            ) : (
              <ProfilesHeroArt caption="An illustration of an advisory board meeting around a table" />
            )}

            <div className="advisory-hero-caption">
              <Users size={20} />

              <div>
                <strong>
                  Leadership through knowledge
                </strong>

                <span>
                  Strategic guidance and collaboration
                </span>
              </div>
            </div>

            <div className="advisory-hero-decoration" />
          </motion.div>

        </div>
      </section>

      {PROFILES_PUBLISHED ? (
        <>
      {/* ======================================
          CHAIRPERSON
      ====================================== */}

      <section className="advisory-chair-section">
        <div className="container">

          <div className="advisory-section-heading">
            <span className="section-label">
              Board Leadership
            </span>

            <h2 className="section-heading">
              Strategic guidance starts with <span>leadership</span>
            </h2>

            <p className="section-description">
              The Chairperson provides leadership and direction
              to the Advisory Board.
            </p>
          </div>

          <div className="chairperson-card">

            <div className="chairperson-image">
              <Image
                src={chairperson.image}
                alt="Placeholder Chairperson portrait"
                width={600}
                height={600}
                unoptimized
              />

              <span className="chairperson-image-label">
                Placeholder portrait
              </span>
            </div>

            <div className="chairperson-content">
              <span className="chairperson-eyebrow">
                01 / Board Leadership
              </span>

              <h3>{chairperson.name}</h3>

              <span className="chairperson-designation">
                {chairperson.designation}
              </span>

              <p>
                This profile is reserved for the official
                Chairperson&apos;s biography, professional experience,
                and institutional contributions.
              </p>

              <button
                type="button"
                className="chairperson-button"
                onClick={() => setSelectedMember(chairperson)}
              >
                Explore profile <ArrowUpRight size={17} />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================
          BOARD MEMBERS
      ====================================== */}

      <section
        className="advisory-members-section"
        id="board-members"
      >
        <div className="container">

          <div className="advisory-section-heading">
            <span className="section-label">
              Our Board Members
            </span>

            <h2 className="section-heading">
              A collective of <span>experience</span>
            </h2>

            <p className="section-description">
              Meet the individuals who will contribute their
              knowledge and perspectives to APRF&apos;s
              institutional direction.
            </p>
          </div>

          <div className="board-members-grid">
            {otherMembers.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                selected={selectedMember.id === member.id}
                onSelect={() => setSelectedMember(member)}
              />
            ))}
          </div>

          {/* SELECTED PROFILE */}

          <div className="board-profile-area">
            <AnimatePresence mode="wait">

              <motion.div
                key={selectedMember.id}
                className="board-profile-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >

                <div className="board-profile-image">
                  <Image
                    src={selectedMember.image}
                    alt="Placeholder profile portrait"
                    width={600}
                    height={600}
                    unoptimized
                  />
                </div>

                <div className="board-profile-content">

                  <span className="section-label">
                    {selectedMember.category}
                  </span>

                  <h3>{selectedMember.name}</h3>

                  <span className="board-profile-designation">
                    {selectedMember.designation}
                  </span>

                  <p>
                    Official biography and professional background
                    will be added here once the verified institutional
                    information is available.
                  </p>

                  <div className="board-profile-meta">

                    <span>
                      <GraduationCap size={17} />
                      Qualifications: To be updated
                    </span>

                    <span>
                      <BookOpen size={17} />
                      Research interests: To be updated
                    </span>

                  </div>
                </div>

              </motion.div>

            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ======================================
          EXPERTISE AREAS
      ====================================== */}

      <section className="advisory-expertise-section">
        <div className="container">

          <div className="advisory-section-heading">
            <span className="section-label">
              Knowledge and Perspectives
            </span>

            <h2 className="section-heading">
              Areas of <span>expertise</span>
            </h2>

            <p className="section-description">
              A proposed framework for presenting the diverse
              knowledge represented across the Advisory Board.
            </p>
          </div>

          <div className="advisory-expertise-grid">

            {expertiseAreas.map((area, index) => {
              const Icon = area.Icon;

              return (
                <motion.div
                  key={area.title}
                  className="advisory-expertise-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                >

                  <div className="advisory-expertise-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <h3>{area.title}</h3>

                  <p>{area.description}</p>

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

        </>
      ) : (
        <ProfilesComingSoon
          id="board-members"
          label="Our Board Members"
          title="Board profiles coming soon"
          text="APRF will introduce the members of its Advisory Board here once their profiles are confirmed."
        />
      )}

      {/* ======================================
          CLOSING SECTION
      ====================================== */}

      <section className="advisory-closing-section">
        <div className="container">

          <span>Guided by Experience.</span>

          <h2>Driven by Evidence.</h2>

          <p>
            Strengthening research, encouraging collaboration,
            and supporting meaningful policy impact.
          </p>

        </div>
      </section>

    </div>
  );
}
import Image from "next/image";
import { ProfilesComingSoon, ProfilesHeroArt } from "./ProfilesComingSoon";
