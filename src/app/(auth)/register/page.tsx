'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Shield, User, BookOpen, Building2, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import InstitutionSearch from '@/components/InstitutionSearch';
import { ThemeToggle } from '@/components/ThemeProvider';

type RegisterRole = 'student' | 'teacher' | 'admin';

const roleTabs: { role: RegisterRole; label: string; icon: React.ReactNode }[] = [
  { role: 'admin', label: 'Institution', icon: <Building2 size={15} /> },
  { role: 'student', label: 'Student', icon: <User size={15} /> },
  { role: 'teacher', label: 'Teacher', icon: <BookOpen size={15} /> },
];

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<RegisterRole>('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Admin fields
  const [institutionName, setInstitutionName] = useState('');
  const [institutionEmail, setInstitutionEmail] = useState('');
  const [headName, setHeadName] = useState('');
  const [primaryContact, setPrimaryContact] = useState('');
  const [alternateContact, setAlternateContact] = useState('');
  const [expectedStudentCount, setExpectedStudentCount] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  // Student fields
  const [studentInstitutionId, setStudentInstitutionId] = useState<number | null>(null);
  const [studentInstitutionName, setStudentInstitutionName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [studentName, setStudentName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentMobile, setStudentMobile] = useState('');
  const [parentMobile, setParentMobile] = useState('');
  const [studentPassword, setStudentPassword] = useState('');

  // Teacher fields
  const [teacherInstitutionId, setTeacherInstitutionId] = useState<number | null>(null);
  const [teacherInstitutionName, setTeacherInstitutionName] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherMobile, setTeacherMobile] = useState('');
  const [teacherAlternate, setTeacherAlternate] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let url = '';
      let body = {};

      if (role === 'admin') {
        url = '/api/auth/register/institution';
        body = {
          institution_name: institutionName,
          institution_email: institutionEmail,
          head_name: headName,
          primary_contact: primaryContact,
          alternate_contact: alternateContact,
          expected_student_count: parseInt(expectedStudentCount) || 0,
          password: adminPassword,
        };
      } else if (role === 'student') {
        if (!studentInstitutionId) {
          setError('Please select your institution');
          setLoading(false);
          return;
        }
        url = '/api/auth/register/student';
        body = {
          institution_id: studentInstitutionId,
          roll_number: rollNumber,
          full_name: studentName,
          father_name: fatherName,
          mother_name: motherName,
          email: studentEmail,
          mobile_number: studentMobile,
          parent_mobile_number: parentMobile,
          password: studentPassword,
        };
      } else {
        if (!teacherInstitutionId) {
          setError('Please select your institution');
          setLoading(false);
          return;
        }
        url = '/api/auth/register/teacher';
        body = {
          institution_id: teacherInstitutionId,
          full_name: teacherName,
          email: teacherEmail,
          mobile_number: teacherMobile,
          alternate_contact: teacherAlternate,
          password: teacherPassword,
        };
      }

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Registration failed');
        return;
      }

      router.push(data.redirect);
      router.refresh();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      {/* Top Bar */}
      <header className="h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between max-w-7xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
        <ThemeToggle className="!h-9 !w-9" />
      </header>

      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 py-8">
        <div className="max-w-2xl mx-auto w-full">
          {/* Header */}
          <div className="text-center mb-6">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent-primary)] text-white flex items-center justify-center">
                <Shield size={19} strokeWidth={2.2} />
              </div>
              <span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">SAKSHAM</span>
            </Link>
            <h1 className="heading-2 text-2xl font-bold text-[var(--text-primary)]">Create Account</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Join the disaster preparedness community
            </p>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-5 sm:p-6 lg:p-8">
            {/* Role Tabs */}
            <div className="flex bg-[var(--bg-subtle)] border border-[var(--border-default)] rounded-lg p-1 mb-6 gap-1">
              {roleTabs.map((tab) => (
                <button
                  key={tab.role}
                  type="button"
                  onClick={() => {
                    setRole(tab.role);
                    setError('');
                  }}
                  className={`
                    flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md
                    text-xs font-semibold transition-colors duration-150 min-h-[38px] cursor-pointer
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]
                    ${
                      role === tab.role
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }
                  `}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* ===== ADMIN FORM ===== */}
              {role === 'admin' && (
                <>
                  <Input
                    label="Institution Name *"
                    placeholder="e.g. Delhi Public School"
                    value={institutionName}
                    onChange={(e) => setInstitutionName(e.target.value)}
                    required
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Institution Email *"
                      type="email"
                      placeholder="admin@school.edu.in"
                      value={institutionEmail}
                      onChange={(e) => setInstitutionEmail(e.target.value)}
                      required
                    />
                    <Input
                      label="Head of Institution *"
                      placeholder="Full name of the head"
                      value={headName}
                      onChange={(e) => setHeadName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Primary Contact *"
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={primaryContact}
                      onChange={(e) => setPrimaryContact(e.target.value)}
                      required
                    />
                    <Input
                      label="Alternate Contact"
                      type="tel"
                      placeholder="Optional"
                      value={alternateContact}
                      onChange={(e) => setAlternateContact(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Expected Student Count"
                      type="number"
                      placeholder="Approximate number of students"
                      value={expectedStudentCount}
                      onChange={(e) => setExpectedStudentCount(e.target.value)}
                    />
                    <div className="relative">
                      <Input
                        label="Password *"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Min 6 characters"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        required
                        minLength={6}
                        className="pr-11"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-1.5 bottom-[3px] text-[var(--text-muted)] hover:text-[var(--text-primary)] p-2 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer rounded-md"
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* ===== STUDENT FORM ===== */}
              {role === 'student' && (
                <>
                  <InstitutionSearch
                    value={studentInstitutionName}
                    onSelect={(inst) => {
                      setStudentInstitutionId(inst.id);
                      setStudentInstitutionName(inst.institution_name);
                    }}
                    error={!studentInstitutionId && error.includes('institution') ? error : undefined}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Roll Number *"
                      placeholder="Your institutional roll number"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      required
                    />
                    <Input
                      label="Full Name *"
                      placeholder="Your full name"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Father's Name"
                      placeholder="Father's name"
                      value={fatherName}
                      onChange={(e) => setFatherName(e.target.value)}
                    />
                    <Input
                      label="Mother's Name"
                      placeholder="Mother's name"
                      value={motherName}
                      onChange={(e) => setMotherName(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Email"
                      type="email"
                      placeholder="Your email (optional)"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                    />
                    <Input
                      label="Mobile Number"
                      type="tel"
                      placeholder="Your mobile (optional)"
                      value={studentMobile}
                      onChange={(e) => setStudentMobile(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Parent Mobile Number"
                      type="tel"
                      placeholder="Parent's mobile (optional)"
                      value={parentMobile}
                      onChange={(e) => setParentMobile(e.target.value)}
                    />
                    <div className="relative">
                      <Input
                        label="Password *"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Min 6 characters"
                        value={studentPassword}
                        onChange={(e) => setStudentPassword(e.target.value)}
                        required
                        minLength={6}
                        className="pr-11"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-1.5 bottom-[3px] text-[var(--text-muted)] hover:text-[var(--text-primary)] p-2 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer rounded-md"
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* ===== TEACHER FORM ===== */}
              {role === 'teacher' && (
                <>
                  <InstitutionSearch
                    value={teacherInstitutionName}
                    onSelect={(inst) => {
                      setTeacherInstitutionId(inst.id);
                      setTeacherInstitutionName(inst.institution_name);
                    }}
                    error={!teacherInstitutionId && error.includes('institution') ? error : undefined}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name *"
                      placeholder="Your full name"
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                      required
                    />
                    <Input
                      label="Email *"
                      type="email"
                      placeholder="Your email address"
                      value={teacherEmail}
                      onChange={(e) => setTeacherEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Mobile Number *"
                      type="tel"
                      placeholder="10-digit mobile number"
                      value={teacherMobile}
                      onChange={(e) => setTeacherMobile(e.target.value)}
                      required
                    />
                    <Input
                      label="Alternate Contact"
                      type="tel"
                      placeholder="Optional"
                      value={teacherAlternate}
                      onChange={(e) => setTeacherAlternate(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                    <Input
                      label="Password *"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Min 6 characters"
                      value={teacherPassword}
                      onChange={(e) => setTeacherPassword(e.target.value)}
                      required
                      minLength={6}
                      className="pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-1.5 bottom-[3px] text-[var(--text-muted)] hover:text-[var(--text-primary)] p-2 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer rounded-md"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </>
              )}

              {error && (
                <div className="bg-[var(--status-danger-soft)] text-[var(--status-danger)] text-xs font-medium p-3 rounded-lg border border-[var(--status-danger-border)] animate-shake">
                  {error}
                </div>
              )}

              <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
                {role === 'admin'
                  ? 'Register Institution'
                  : `Register as ${role === 'student' ? 'Student' : 'Teacher'}`}
              </Button>
            </form>

            <div className="mt-6 text-center pt-4 border-t border-[var(--border-default)]">
              <p className="text-xs text-[var(--text-secondary)]">
                Already have an account?{' '}
                <Link href="/login" className="text-[var(--accent-primary)] font-semibold hover:underline">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
