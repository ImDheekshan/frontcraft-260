import React from 'react';
import Header from '../components/Header';
import TeamMemberList from '../components/TeamMemberList';
import MemberProfile from '../components/MemberProfile';
import Footer from '../components/Footer';

const Team = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <Header />
      <main>
        <TeamMemberList />
        <MemberProfile />
      </main>
      <Footer />
    </div>
  );
};

export default Team;