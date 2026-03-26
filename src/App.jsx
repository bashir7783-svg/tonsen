import { useState, useEffect } from "react";
import personalPhoto from "./assets/darjeling.jpg";
import "./App.css";

function App() {

  // ✅ Countdown state
  const [time, setTime] = useState({
    days: 365,
    hours: 10,
    minutes: 24,
    seconds: 59,
  });

  // ✅ Countdown logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          if (minutes > 0) {
            minutes--;
            seconds = 59;
          } else {
            if (hours > 0) {
              hours--;
              minutes = 59;
              seconds = 59;
            } else {
              if (days > 0) {
                days--;
                hours = 23;
                minutes = 59;
                seconds = 59;
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <br />

      {/* Avatar Images */}
      <div className="avatar">
        <div className="w-32 rounded">
          <img src={personalPhoto} alt="profile" />
        </div>
      </div>

      <div className="avatar">
        <div className="w-20 rounded">
          <img src={personalPhoto} alt="profile" />
        </div>
      </div>

      <div className="avatar">
        <div className="w-16 rounded">
          <img src={personalPhoto} alt="profile" />
        </div>
      </div>

      <div className="avatar">
        <div className="w-8 rounded">
          <img src={personalPhoto} alt="profile" />
        </div>
      </div>

      <br />

      <div class="badge badge-primary">think</div>
      <div class="badge badge-secondary">hardwork</div>
      <div class="badge badge-accent">practice</div>
      <div class="badge badge-neutral">levelBest</div>
      <div class="badge badge-info">Timing</div>
      <div class="badge badge-success">longTime</div>
      <div class="badge badge-warning">struggle</div>
      <div class="badge badge-error">Programmer</div>

      <br /><br />

      {/* ✅ Fixed Countdown */}
      <div className="flex flex-wrap justify-center gap-5 text-center">
        <div>
          <span className="countdown font-bold text-2xl sm:text-3xl md:text-4xl">
            <span style={{ "--value": time.days ,color:"red"}}>{time.days}</span>
          </span>
          <span className="text-red-500">days</span>
        </div>
        <div>
          <span className="countdown font-bold text-2xl sm:text-3xl md:text-4xl">
            <span style={{ "--value": time.hours,color:"red" }}>{time.hours}</span>
          </span>
          <span className="text-red-500">hours</span>
        </div>
        <div>
          <span className="countdown font-bold text-2xl sm:text-3xl md:text-4xl">
            <span style={{ "--value": time.minutes,color:"red" }}>{time.minutes}</span>
          </span>
          <span className="text-red-500">min</span>
        </div>
        <div>
          <span className="countdown font-bold text-2xl sm:text-3xl md:text-4xl">
            <span style={{ "--value": time.seconds ,color:"red"}}>{time.seconds}</span>
          </span>
          <span className="text-red-500">sec</span>
        </div>
      </div>

      <br />
      <span className="text-rotate text-7xl duration-6000">
        <span className="justify-items-center text-red-500 text-4x1 font-bold">
          <span>hard work</span>
          <br />
          <br />
          <span className="font-bold italic text-green-500 px-1">Success ▶︎▶︎</span>
        </span>
      </span>

      <br /><br /><br /><br /><br /><br /><br /><br /><br /><br /><br />

      <div class="navbar bg-teal-500 justify-between px-6 py-2 shadow-sm">
        <div class="flex-1">
          <a class="btn btn-ghost text-red-500 text-xl">Md.Bashir Ahamed</a>
          <p>Programmer</p>
        </div>
        <div class="flex gap-2">
          <input type="text" placeholder="Search" class="input input-bordered w-24 md:w-auto" />
          <div class="dropdown dropdown-end">
            <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
              <div class="w-10 rounded-full">
                <img alt="Tailwind CSS Navbar component" src={personalPhoto} />
              </div>
            </div>
            <ul tabindex="-1" class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li>
                <a class="justify-between">
                  Profile
                  <span class="badge">New</span>
                </a>
              </li>
              <li><a>Settings</a></li>
              <li><a>Logout</a></li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;