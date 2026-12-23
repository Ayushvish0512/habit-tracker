import { useState } from 'react';
import { DESIGN_IMAGES } from '../data/initialData';
import { ResilientImage } from './ResilientImage';
import { Link } from 'react-router-dom';

export function HomePage() {
  // Added state to make the demo sandbox genuinely interactive
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Morning Blood Pressure Pill',
      tag: 'Health',
      tagColor: 'bg-[#008F8B]/10 text-[#008F8B] border-[#008F8B]/20',
      meta: 'Assigned by Family · 08:00 AM · Daily',
      checked: true,
    },
    {
      id: 2,
      title: 'Book Flight Tickets to Mumbai',
      tag: 'Errands',
      tagColor: 'bg-[#008F8B]/10 text-[#008F8B] border-[#008F8B]/20',
      meta: 'Self (Private) · Due today · Trip prep',
      checked: false,
    },
    {
      id: 3,
      title: 'Bike Wash and Chain Lube',
      tag: 'Chores',
      tagColor: 'bg-[#C46300]/10 text-[#C46300] border-[#C46300]/20',
      meta: 'Shared with Friends · Saturday 10:00 AM',
      checked: false,
    },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, checked: !t.checked } : t))
    );
  };

  const completedCount = tasks.filter((t) => t.checked).length;

  return (
    <div className="min-h-screen w-full bg-background relative font-sans overflow-x-clip">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md border-b border-line">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              sync_saved_locally
            </span>
          </div>
          <span className="font-bold text-lg text-ink tracking-tight">
            RoutineSync
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-soft text-primary border border-primary-soft whitespace-nowrap">
            Demo Mode
          </span>
          <Link
            to="/signin"
            className="inline-flex min-h-11 items-center text-sm font-medium px-5 py-2.5 rounded-full bg-surface-2 text-ink-2 hover:bg-line transition-colors whitespace-nowrap"
          >
            Sign In
          </Link>
        </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-5 py-10 sm:px-8 sm:py-12 lg:gap-20 lg:px-10 lg:py-14 xl:gap-24">
        {/* 1. Hero & Primary Entry */}
        <section aria-label="Welcome to RoutineSync Demo" className="flex flex-col gap-8 sm:gap-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 xl:gap-14">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-sm group lg:col-start-2 lg:row-span-2 lg:h-full">
            <ResilientImage
              src=""
              alt="Sunlit home desk with daily planner and coffee mug"
              variant="banner"
              fallbackText="RoutineSync · Sunlit Daily Planner"
              className="w-full h-48 sm:h-60 md:h-72 lg:h-full lg:min-h-80 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
          </div>
          
          <div className="flex flex-col gap-4 sm:gap-5 text-center lg:text-left lg:self-end">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tight leading-tight text-balance">
              Try RoutineSync in{' '}
              <span className="text-primary">
                Demo Mode
              </span>
            </h1>
            <p className="mx-auto max-w-xl text-ink-2 leading-relaxed sm:text-lg lg:mx-0">
              Explore how daily habits, one-time errands, biweekly chores, and
              shared family tasks work together before creating your account.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row lg:self-start">
            <Link
              to="/dashboard"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 min-h-14 px-6 py-3.5 text-base whitespace-nowrap rounded-xl bg-primary text-white font-semibold shadow-md hover:bg-[#C9004B] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-sm transition-all duration-200"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                play_arrow
              </span>
              Open Demo Dashboard
            </Link>
            <Link
              to="/new-task"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 min-h-14 px-6 py-3.5 text-base whitespace-nowrap rounded-xl bg-surface text-ink-2 border border-line font-semibold hover:bg-surface-2 hover:border-line active:scale-[0.98] transition-all duration-200"
            >
              <span className="material-symbols-outlined text-xl text-ink-2" aria-hidden="true">
                add_task
              </span>
              Try Creating a Task
            </Link>
          </div>
        </section>

        {/* 2. What You Will Get */}
        <section aria-label="What you will get" className="flex flex-col gap-6 sm:gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-ink">What You Will Get</h2>
            <p className="text-ink-2">Everything included in the RoutineSync workspace:</p>
          </div>
          <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: 'calendar_month',
                bg: 'bg-primary-soft',
                text: 'text-primary',
                title: 'Flexible Task Timing',
                desc: 'Schedule one-time errands, daily habits, biweekly chores, whole-day reminders, or exact-time alerts like 08:00 AM medicine.',
              },
              {
                icon: 'group',
                bg: 'bg-[#C46300]/10',
                text: 'text-[#C46300]',
                title: 'Shared & Private Profiles',
                desc: 'Let family and friends add tasks to your shared list, while marking personal plans as Self (Private) so only you can see them.',
              },
              {
                icon: 'local_fire_department',
                bg: 'bg-[#008F8B]/10',
                text: 'text-[#008F8B]',
                title: 'Built-in Habit Tracker',
                desc: 'Follow daily streaks and completion rates across your household without switching to a separate habit app.',
              },
            ].map((feature, i) => (
              <article
                key={i}
                className="bg-surface border border-line rounded-2xl p-6 sm:p-8 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <span
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${feature.bg} ${feature.text} shrink-0`}
                >
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    {feature.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-ink">{feature.title}</h3>
                  <p className="text-sm text-ink-2 leading-relaxed">{feature.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. How to Use RoutineSync in Demo Mode */}
        <section aria-label="How to use this app in demo mode" className="flex flex-col gap-6 sm:gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-ink">How to Use the Demo</h2>
            <p className="text-ink-2">Four quick ways to test every screen:</p>
          </div>
          <div className="grid gap-px bg-line border border-line rounded-2xl overflow-hidden shadow-sm md:grid-cols-2">
            {[
              {
                icon: 'dashboard',
                title: "Filter & Tick Off Today's List",
                desc: "On Home, tap the Habits, Chores, Errands, or Health chips, search by keyword, and check off completed items.",
              },
              {
                icon: 'add_circle',
                title: 'Create Shared or Private Tasks',
                desc: 'Tap New Task in the footer to pick an assignee, choose One-time, Recurring, or Biweekly, and toggle Private Task.',
              },
              {
                icon: 'menu',
                title: 'Adjust App Settings in the Sider',
                desc: 'Tap the top-left menu button to manage notification reminders, camera and mic permissions, and private task lock.',
              },
              {
                icon: 'person',
                title: 'Manage Family & Friends Access',
                desc: 'Open Profile in the footer to sign in or invite household members so they can add tasks directly to your schedule.',
              },
            ].map((step, i) => (
              <div
                key={i}
                className="bg-surface p-6 sm:p-8 flex items-start gap-4 hover:bg-surface-2/50 transition-colors"
              >
                <span className="material-symbols-outlined text-2xl text-primary shrink-0 mt-0.5" aria-hidden="true">
                  {step.icon}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold text-ink">{step.title}</h3>
                  <p className="text-sm text-ink-2 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Interactive Demo Sandbox */}
        <section aria-label="Try ticking a demo task" className="flex flex-col gap-6 sm:gap-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-ink">Try It Right Here</h2>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-surface-2 text-ink-2 border border-line tabular-nums">
              {completedCount} of {tasks.length} done
            </span>
          </div>
          <ul className="bg-surface border border-line rounded-2xl overflow-hidden shadow-sm divide-y divide-line">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="p-5 sm:p-6 flex items-start gap-4 group cursor-pointer hover:bg-surface-2/50 transition-colors"
                onClick={() => toggleTask(task.id)}
              >
                <input
                  type="checkbox"
                  checked={task.checked}
                  onChange={() => toggleTask(task.id)}
                  className="mt-1 w-5 h-5 rounded-md border-line text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer transition-all"
                  onClick={(e) => e.stopPropagation()} // Prevent double-firing
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-medium text-ink transition-all duration-200 ${
                        task.checked ? 'line-through text-ink-2' : ''
                      }`}
                    >
                      {task.title}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border shrink-0 ${task.tagColor}`}
                    >
                      {task.tag}
                    </span>
                  </div>
                  <span className="text-xs text-ink-2 font-medium tabular-nums">
                    {task.meta}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Bottom CTA */}
        <section aria-label="Start using RoutineSync" className="pb-8">
          <article className="bg-gradient-to-br from-primary to-[#C9004B] rounded-2xl p-7 sm:p-10 lg:p-12 flex flex-col gap-6 sm:gap-7 text-white shadow-lg">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">Ready for the full experience?</h2>
                <p className="text-primary-soft text-sm">Jump straight into the live demo dashboard.</p>
              </div>
              <div className="flex -space-x-2 shrink-0">
                <ResilientImage
                  src={DESIGN_IMAGES.avatarAlex}
                  alt="Alex"
                  fallbackText="Alex"
                  className="w-9 h-9 rounded-full object-cover border-2 border-primary"
                />
                <ResilientImage
                  src={DESIGN_IMAGES.avatarMaya}
                  alt="Maya"
                  fallbackText="Maya"
                  className="w-9 h-9 rounded-full object-cover border-2 border-primary"
                />
                <ResilientImage
                  src={DESIGN_IMAGES.avatarSam}
                  alt="Sam"
                  fallbackText="Sam"
                  className="w-9 h-9 rounded-full object-cover border-2 border-primary"
                />
              </div>
            </div>
            <Link
              to="/dashboard"
              className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 min-h-14 px-6 py-3.5 sm:px-10 text-base whitespace-nowrap rounded-xl bg-surface text-primary font-bold shadow-sm hover:bg-primary-soft hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Launch Demo Dashboard
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </article>
        </section>
      </main>

      <footer className="w-full max-w-7xl mx-auto flex items-center justify-center gap-2 px-5 pb-6 pt-2 text-xs text-ink-2">
        <span>© 2026 RoutineSync</span>
        <span aria-hidden="true">·</span>
        <Link to="/privacy" className="font-semibold text-primary hover:opacity-80">
          Privacy Policy
        </Link>
      </footer>
    </div>
  );
}
