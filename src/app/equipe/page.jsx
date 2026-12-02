"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

const staffMembers = [
  {
    name: "So",
    image: "/staff/so.png",
    rank: "Web Developer",
    height: 140,
  },
  {
    name: "Tyx",
    image: "/staff/tyx.png",
    rank: "Owner & Developer",
    height: 140,
  },

  {
    name: "Rouanito Savastano",
    image: "/logo.png",
    rank: "Owner",
    height: 140,
  },
  {
    name: "ZeryOx",
    image: "/logo.png",
    rank: "Head GGO",
    height: 140,
  },
  {
    name: "Raven Rodriguez",
    image: "/logo.png",
    rank: "Owner",
    height: 140,
  },
  {
    name: "Nono",
    image: "/logo.png",
    rank: "Head Staff",
    height: 140,
  },
  {
    name: "sebgamer27",
    image: "/logo.png",
    rank: "Owner",
    height: 140,
  },
];

function Staff() {
  const [search, setSearch] = useState("");
  const filteredStaff = staffMembers.filter((member) =>
    member.name.toLowerCase().includes(search.toLowerCase())  
  );
  return <div className={styles.staffContainer}>
          <div className={styles.staff}>
            <h1 className={styles.title}>
              NOSTRA <span className={styles.highlight}>STAFF</span>
            </h1>

            <div className={styles.searchBar}>
                <input type="text" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            <div className={styles.staffContent}>
              {filteredStaff.map((member, i) => (
              <div className={`${styles.staffItem} spawnCard`}  key={i} style={{ animationDelay: `${i * 0.19}s` }}>
                  <div className={styles.staffImage}>
                    <Image src={member.image} alt="staff-item" width={140} height={140} className={styles.image} loading="lazy" style={{ height: member.height }} />
                  </div>

                  <div className={styles.staffInfo}>
                    <h2 className={styles.staffItemTitle}>{member.name}</h2>
                    <p className={styles.staffItemSubtitle}>{member.rank}</p>
                  </div>
              </div>
              ))} 
            </div>
          </div>
    </div>
}

export default Staff;
