<>
  <meta charSet="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Demo Home — RoutineSync</title>
  <link
    href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700&family=Geist:wght@400;500;600&display=swap"
    rel="stylesheet"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
    rel="stylesheet"
  />
  <style
    dangerouslySetInnerHTML={{
      __html:
        ".material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, .material-icons { display: inline-block; width: 1em; height: 1em; line-height: 1 !important; box-sizing: content-box; overflow: hidden; white-space: nowrap; direction: ltr; vertical-align: middle; }"
    }}
  />
  <div
    className="min-h-[884px] max-w-[390px] mx-auto flex flex-col gap-section pb-12"
    data-stitch-vh="min-h-[884px]===min-h-screen"
  >
    {/* Top Bar */}
    <header className="sticky top-0 z-20 bg-background border-b border-line px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm">
      <div className="inline-flex items-center gap-gutter-sm">
        <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-primary text-on-primary">
          <span
            className="material-symbols-outlined text-[20px]"
            aria-hidden="true"
          >
            sync_saved_locally
          </span>
        </span>
        <span
          data-design-text-token="title-md"
          className="font-title text-title-md text-ink"
        >
          RoutineSync
        </span>
      </div>
      <div className="flex items-center gap-gutter-sm">
        <span
          data-design-text-token="label-md"
          className="font-label text-label-md px-3 py-1 rounded-full bg-primary-soft text-on-primary-soft border border-line"
        >
          Demo Mode
        </span>
        <a
          href="../account-access/AccountAccess.html"
          data-design-text-token="label-md"
          className="font-label text-label-md px-3 py-1.5 rounded-full bg-surface border border-line text-ink hover:bg-surface-2"
        >
          Sign In
        </a>
      </div>
    </header>
    <main className="px-page-margin flex flex-col gap-section">
      {/* 1. Hero & Primary Entry */}
      <section
        aria-label="Welcome to RoutineSync Demo"
        className="flex flex-col gap-gutter-lg"
      >
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrBW7XKdOAmuTlG-HDcKJRKMd_HKEfFKIl6CUdGQB_x17V5YCTOSCg4lGr-XJ3ZaLfQnDdRo0sDy3AhBMdrLjA-LGOtMJEPj7O3PIh_FBjpW8Yjwp1eCRvK_FZV_K0NGNRAZk9WbVOTqYsprztmDeoD6N5MkPyeUTQzQ2wBZLZKPRULvzaji6JFXygtIVwrXDQOOao-1PT56lzlS8wn5dJXGve-FNLqfIi7dc-Q1LRwGZTii"
            alt="Sunlit home desk with daily planner and coffee mug"
            className="w-full h-44 object-cover"
          />
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <h1
            data-design-text-token="display-lg-mobile"
            className="font-display text-display-lg-mobile text-ink text-balance"
          >
            Try RoutineSync in Demo Mode
          </h1>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-ink-2 text-pretty"
          >
            Explore how daily habits, one-time errands, biweekly chores, and
            shared family tasks work together before creating your account.
          </p>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <a
            href="../dashboard/Dashboard.html"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary transition-opacity duration-state-change hover:opacity-90"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              play_arrow
            </span>
            <span
              data-design-text-token="label-lg"
              className="font-label text-label-lg"
            >
              Open Demo Dashboard
            </span>
          </a>
          <a
            href="../new-task/NewTask.html"
            data-component-id="button-secondary"
            data-component-type="button"
            data-component-variant="secondary"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-surface text-ink border border-line transition-colors duration-state-change hover:bg-surface-2"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              add_task
            </span>
            <span
              data-design-text-token="label-lg"
              className="font-label text-label-lg"
            >
              Try Creating a Task
            </span>
          </a>
        </div>
      </section>
      {/* 2. What You Will Get */}
      <section
        aria-label="What you will get"
        className="flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-ink"
          >
            What You Will Get
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-ink-2"
          >
            Everything included in the RoutineSync workspace:
          </p>
        </div>
        <div className="flex flex-col gap-gutter-md">
          <article className="bg-surface border border-line rounded-lg p-gutter-lg flex items-start gap-gutter-md">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-primary-soft text-on-primary-soft shrink-0">
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                calendar_month
              </span>
            </span>
            <div className="flex flex-col gap-1">
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-ink"
              >
                Flexible Task Timing
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-ink-2"
              >
                Schedule one-time errands, daily habits, biweekly chores,
                whole-day reminders, or exact-time alerts like 08:00 AM
                medicine.
              </p>
            </div>
          </article>
          <article className="bg-surface border border-line rounded-lg p-gutter-lg flex items-start gap-gutter-md">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-tertiary text-on-tertiary shrink-0">
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                group
              </span>
            </span>
            <div className="flex flex-col gap-1">
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-ink"
              >
                Shared &amp; Private Profiles
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-ink-2"
              >
                Let family and friends add tasks to your shared list, while
                marking personal plans as Self (Private) so only you can see
                them.
              </p>
            </div>
          </article>
          <article className="bg-surface border border-line rounded-lg p-gutter-lg flex items-start gap-gutter-md">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-success text-on-success shrink-0">
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                local_fire_department
              </span>
            </span>
            <div className="flex flex-col gap-1">
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-ink"
              >
                Built-in Habit Tracker
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-ink-2"
              >
                Follow daily streaks and completion rates across your household
                without switching to a separate habit app.
              </p>
            </div>
          </article>
        </div>
      </section>
      {/* 3. How to Use RoutineSync in Demo Mode */}
      <section
        aria-label="How to use this app in demo mode"
        className="flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-ink"
          >
            How to Use the Demo
          </h2>
          <p
            data-design-text-token="body-md"
            className="font-body text-body-md text-ink-2"
          >
            Four quick ways to test every screen:
          </p>
        </div>
        <article className="bg-surface border border-line rounded-lg divide-y divide-line">
          <div className="p-gutter-lg flex items-start gap-gutter-md">
            <span
              className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              dashboard
            </span>
            <div className="flex flex-col gap-1">
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-ink"
              >
                Filter &amp; Tick Off Today's List
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-ink-2"
              >
                On Home, tap the Habits, Chores, Errands, or Health chips,
                search by keyword, and check off completed items.
              </p>
            </div>
          </div>
          <div className="p-gutter-lg flex items-start gap-gutter-md">
            <span
              className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              add_circle
            </span>
            <div className="flex flex-col gap-1">
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-ink"
              >
                Create Shared or Private Tasks
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-ink-2"
              >
                Tap New Task in the footer to pick an assignee, choose One-time,
                Recurring, or Biweekly, and toggle Private Task.
              </p>
            </div>
          </div>
          <div className="p-gutter-lg flex items-start gap-gutter-md">
            <span
              className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              menu
            </span>
            <div className="flex flex-col gap-1">
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-ink"
              >
                Adjust App Settings in the Sider
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-ink-2"
              >
                Tap the top-left menu button to manage notification reminders,
                camera and mic permissions, and private task lock.
              </p>
            </div>
          </div>
          <div className="p-gutter-lg flex items-start gap-gutter-md">
            <span
              className="material-symbols-outlined text-[22px] text-primary shrink-0 mt-0.5"
              aria-hidden="true"
            >
              person
            </span>
            <div className="flex flex-col gap-1">
              <h3
                data-design-text-token="title-md"
                className="font-title text-title-md text-ink"
              >
                Manage Family &amp; Friends Access
              </h3>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-ink-2"
              >
                Open Profile in the footer to sign in or invite household
                members so they can add tasks directly to your schedule.
              </p>
            </div>
          </div>
        </article>
      </section>
      {/* 4. Interactive Demo Sandbox */}
      <section
        aria-label="Try ticking a demo task"
        className="flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between">
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-ink"
          >
            Try It Right Here
          </h2>
          <span
            data-design-text-token="label-sm"
            className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-surface-2 border border-line text-ink-2 tabular-nums"
            id="demoProgress"
          >
            1 of 3 done
          </span>
        </div>
        <ul className="bg-surface border border-line rounded-lg divide-y divide-line overflow-hidden">
          <li className="px-gutter-lg py-gutter-md flex items-start gap-gutter-md">
            <input
              type="checkbox"
              defaultChecked=""
              className="demo-check mt-0.5 w-5 h-5 rounded-sm border-line text-primary focus:ring-primary cursor-pointer"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  data-design-text-token="label-lg"
                  className="font-label text-label-lg text-ink"
                >
                  Morning Blood Pressure Pill
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-tertiary text-on-tertiary shrink-0"
                >
                  Health
                </span>
              </div>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-ink-2 tabular-nums"
              >
                Assigned by Family · 08:00 AM · Daily
              </span>
            </div>
          </li>
          <li className="px-gutter-lg py-gutter-md flex items-start gap-gutter-md">
            <input
              type="checkbox"
              className="demo-check mt-0.5 w-5 h-5 rounded-sm border-line text-primary focus:ring-primary cursor-pointer"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  data-design-text-token="label-lg"
                  className="font-label text-label-lg text-ink"
                >
                  Book Flight Tickets to Mumbai
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-primary-soft text-on-primary-soft shrink-0"
                >
                  Errands
                </span>
              </div>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-ink-2"
              >
                Self (Private) · Due today · Trip prep
              </span>
            </div>
          </li>
          <li className="px-gutter-lg py-gutter-md flex items-start gap-gutter-md">
            <input
              type="checkbox"
              className="demo-check mt-0.5 w-5 h-5 rounded-sm border-line text-primary focus:ring-primary cursor-pointer"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  data-design-text-token="label-lg"
                  className="font-label text-label-lg text-ink"
                >
                  Bike Wash and Chain Lube
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary shrink-0"
                >
                  Chores
                </span>
              </div>
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm text-ink-2 tabular-nums"
              >
                Shared with Friends · Saturday 10:00 AM
              </span>
            </div>
          </li>
        </ul>
      </section>
      {/* 5. Bottom CTA */}
      <section aria-label="Start using RoutineSync">
        <article className="bg-surface border border-line rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-0.5">
              <h2
                data-design-text-token="title-md"
                className="font-title text-title-md text-ink"
              >
                Ready for the full experience?
              </h2>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-ink-2"
              >
                Jump straight into the live demo dashboard.
              </p>
            </div>
            <div className="flex -space-x-2 shrink-0">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrA9q7-oDpavpuOXM6BAUB3fuaOUShCbIc8K96XpX2hK-EIGOpHeMS5leOgGMUBGAF6LbN26orB1Mj9uST-Z6BJP9rk2jSFc_iUO8x_9WuSkj3TFu-JhKzniM3kiWaBYB2cKHywoTY1zhfYU3l8kY4Mi45zWvoVy-KDwhIQW4dLVCPo1aZQtzuqYsquJRfeDr8iEWgPrU3EYIVKGB7NJ1xxIOvIafUXAn-QLc_28wxUzU_HTsok"
                alt="Alex"
                className="w-8 h-8 rounded-full object-cover border-2 border-surface"
              />
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrA0IbAy0vS_SIo21Td2c7M9uMPJwGxNGSpPqmo2mc9yKOzPOSdf5AKRgkkGMTxAFXVtLEJUwhsi5LUJvsi2imjJvqoS1B-ApZY9ioGmJeW86FUJID4HuKNvgQ7stC9l3mAI3NfwoEjj0gqUWBWaM6D_5AutRe0WDMmh6hCYIMJ1DTYIV-MkYx3RVL7bf8i2Fd7rwPLDnIwFwNX_btLX2sxIf-6873Xv6g2zQQbtoVw3bk1YmQ"
                alt="Maya"
                className="w-8 h-8 rounded-full object-cover border-2 border-surface"
              />
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrA-jOX41_Dgc2PRZTxT7onydgi43vKjvNzv-NSf0YIIdFn4WLuriJfT8uUYiHxwVx0n827p91nKgEgrVkinEysET-VZ206rtWckjLPggpSupo6hQZ0fGCLXOsAqZ8vJuEF20fgmv0knkksZcegVOouXbvaFBfi3s_NvGV4-d0fc66AtS0wxRQDlmyDjaazmLJgEdPRBhVelq1oA2vrVC5XHJ4KOETO1cqYCYixPFKg_hC5T"
                alt="Sam"
                className="w-8 h-8 rounded-full object-cover border-2 border-surface"
              />
            </div>
          </div>
          <a
            href="../dashboard/Dashboard.html"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-primary text-on-primary transition-opacity duration-state-change hover:opacity-90"
          >
            <span
              data-design-text-token="label-lg"
              className="font-label text-label-lg"
            >
              Launch Demo Dashboard
            </span>
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </a>
        </article>
      </section>
    </main>
  </div>
</>
