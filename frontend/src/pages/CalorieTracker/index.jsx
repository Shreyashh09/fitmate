import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Flame,
  Plus,
  Trash2,
  Utensils,
  Target,
  Check,
  Search,
  RotateCcw,
  Coffee,
  Sun,
  Moon,
  Apple,
  Loader2,
  SlidersHorizontal,
} from "lucide-react";
import axios from "axios";
import { API_BASE_URL } from "../../config/api";
import { useAuth } from "../../context/AuthContext";
import "./CalorieTracker.css";

const mealIcons = { breakfast: Coffee, lunch: Sun, dinner: Moon, snack: Apple };
const number = (value) => Number(value || 0).toLocaleString();

// Pure presentation can be previewed with fixtures without an authenticated session.
function renderTrackerDashboard(state) {
  const {
    foods,
    totalCalories,
    targetCalories,
    dietPlan,
    loading,
    mealsLoading,
    error,
    mealError,
    pending,
    newFood,
    newCalories,
    targetDraft,
    editingTarget,
    query,
    confirmReset,
    notice,
    setNewFood,
    setNewCalories,
    setTargetDraft,
    setEditingTarget,
    setQuery,
    setConfirmReset,
    onAdd,
    onDelete,
    onTarget,
    onReset,
    onMeal,
    onRetry,
  } = state;
  const percentage =
    targetCalories > 0 ? Math.round((totalCalories / targetCalories) * 100) : 0;
  const remaining = targetCalories - totalCalories;
  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(query.toLowerCase()),
  );
  const meals = dietPlan?.meals || [];
  return (
    <main className="tracker-page">
      <header className="page-heading">
        <div>
          <p className="eyebrow">
            <span className="accent-line" /> YOUR DAILY CHECK-IN
          </p>
          <h1>Eat well. Feel good.</h1>
          <p>A clearer picture of what fuels your day.</p>
        </div>
        <span className="page-tag">
          <Flame size={16} /> Calorie tracker
        </span>
      </header>
      {error && (
        <div className="tracker-message error" role="alert">
          {error}
          <button onClick={onRetry} disabled={!!pending}>
            Try again
          </button>
        </div>
      )}
      {notice && (
        <div className="tracker-message success" role="status">
          <Check size={17} />
          {notice}
        </div>
      )}
      <section
        className="tracker-overview"
        aria-label="Calorie overview"
        aria-busy={loading}
      >
        <article className="energy-card">
          <div className="panel-heading">
            <span>
              <Flame size={18} /> Daily energy
            </span>
            <span className="subtle-badge">kcal</span>
          </div>
          <div className="energy-content">
            <div
              className="calorie-ring"
              role="img"
              aria-label={`${number(totalCalories)} of ${number(targetCalories)} calories, ${percentage}% of target`}
              style={{ "--progress": `${Math.min(percentage, 100)}%` }}
            >
              <div>
                <strong>{loading ? "—" : number(totalCalories)}</strong>
                <span>calories logged</span>
              </div>
            </div>
            <div className="energy-details">
              <span className="muted">
                {remaining < 0 ? "Above your target" : "Remaining today"}
              </span>
              <strong>
                {loading ? "—" : number(Math.abs(remaining))}
                <small> kcal</small>
              </strong>
              <span className="progress-label">
                {percentage}% of daily target
              </span>
              <p>
                {remaining < 0
                  ? "Your log is a guide, not a score. Every day is different."
                  : "Small choices. A little more awareness. Your own pace."}
              </p>
            </div>
          </div>
          <div className="energy-footer">
            <span>
              <span className="legend-dot" /> Consumed
            </span>
            <span>
              <span className="legend-dot muted-dot" /> Daily target{" "}
              <b>{number(targetCalories)}</b>
            </span>
          </div>
        </article>
        <div className="overview-side">
          <article className="stat-card">
            <div className="stat-icon">
              <Target size={21} />
            </div>
            <div className="stat-label">Daily target</div>
            <strong>
              {number(targetCalories)}
              <small> kcal</small>
            </strong>
            <button
              className="text-button"
              onClick={() => setEditingTarget(!editingTarget)}
              aria-expanded={editingTarget}
            >
              <SlidersHorizontal size={14} /> Adjust target
            </button>
          </article>
          <article className="stat-card">
            <div className="stat-icon lavender">
              <Utensils size={21} />
            </div>
            <div className="stat-label">Food entries</div>
            <strong>
              {foods.length}
              <small> logged</small>
            </strong>
            <p>Every entry adds to the picture.</p>
          </article>
        </div>
      </section>
      {editingTarget && (
        <form className="target-editor panel" onSubmit={onTarget}>
          <label htmlFor="target-calories">
            Daily calorie target <span className="muted">(kcal)</span>
          </label>
          <input
            id="target-calories"
            type="number"
            min="1"
            max="20000"
            step="1"
            required
            value={targetDraft}
            onChange={(e) => setTargetDraft(e.target.value)}
          />
          <button className="button-primary" disabled={!!pending || loading}>
            Save target
          </button>
          <button
            className="button-secondary"
            type="button"
            onClick={() => setEditingTarget(false)}
          >
            Cancel
          </button>
        </form>
      )}
      <div className="tracker-columns">
        <section
          className="food-journal panel"
          aria-labelledby="food-log-title"
        >
          <div className="panel-title">
            <div>
              <p className="eyebrow">ONE ENTRY AT A TIME</p>
              <h2 id="food-log-title">
                Your food journal{" "}
                <span className="count-badge">{foods.length}</span>
              </h2>
            </div>
            <Utensils size={20} className="muted" />
          </div>
          <form className="food-entry-form" onSubmit={onAdd}>
            <label htmlFor="food-name">
              What did you eat?
              <input
                id="food-name"
                placeholder="e.g. Oats with banana"
                value={newFood}
                onChange={(e) => setNewFood(e.target.value)}
                maxLength={200}
                required
              />
            </label>
            <label htmlFor="food-calories">
              Calories
              <input
                id="food-calories"
                type="number"
                min="1"
                max="20000"
                step="1"
                placeholder="kcal"
                value={newCalories}
                onChange={(e) => setNewCalories(e.target.value)}
                required
              />
            </label>
            <button
              className="button-primary"
              type="submit"
              disabled={!!pending || loading}
            >
              {pending === "add" ? (
                <Loader2 className="spin" size={18} />
              ) : (
                <Plus size={18} />
              )}{" "}
              Add food
            </button>
          </form>
          <div className="journal-toolbar">
            <span>
              {query
                ? `${filteredFoods.length} result${filteredFoods.length === 1 ? "" : "s"}`
                : "Logged foods"}
            </span>
            <label className="journal-search">
              <Search size={16} />
              <input
                aria-label="Search food log"
                placeholder="Find a food"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          {loading ? (
            <div className="tracker-empty">
              <Loader2 className="spin" />
              <p>Getting your journal ready…</p>
            </div>
          ) : filteredFoods.length ? (
            <ul className="journal-list">
              {filteredFoods.map((food, index) => (
                <li key={food._id || `${food.name}-${index}`}>
                  <div className="food-symbol">
                    <Utensils size={18} />
                  </div>
                  <div className="food-description">
                    <strong>{food.name}</strong>
                    <span>Food entry</span>
                  </div>
                  <span className="food-energy">
                    {number(food.calories)} <small>kcal</small>
                  </span>
                  <button
                    className="icon-button remove-food"
                    disabled={!!pending}
                    onClick={() => onDelete(food)}
                    aria-label={`Remove ${food.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="tracker-empty">
              <div className="empty-icon">
                <Utensils size={25} />
              </div>
              <h3>
                {query ? "No matching foods" : "A fresh start for your log"}
              </h3>
              <p>
                {query
                  ? "Try a different name or clear your search."
                  : "Add your first food above, or log a meal from your plan."}
              </p>
            </div>
          )}
          <footer className="journal-footer">
            <span>
              Total logged <strong>{number(totalCalories)} kcal</strong>
            </span>
            <button
              className="text-button"
              disabled={!foods.length || !!pending}
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw size={14} /> Clear log
            </button>
          </footer>
          <p className="journal-note">
            Entries stay in your journal until you clear the log.
          </p>
          {confirmReset && (
            <div
              className="reset-confirm"
              role="group"
              aria-label="Confirm clearing food log"
            >
              <p>Clear all food entries? This cannot be undone.</p>
              <div>
                <button
                  className="button-secondary"
                  onClick={() => setConfirmReset(false)}
                >
                  Keep entries
                </button>
                <button
                  className="button-danger"
                  disabled={!!pending}
                  onClick={onReset}
                >
                  Clear all entries
                </button>
              </div>
            </div>
          )}
        </section>
        <aside
          className="planned-meals panel"
          aria-labelledby="planned-meals-title"
        >
          <div className="panel-title">
            <div>
              <p className="eyebrow">LESS GUESSWORK</p>
              <h2 id="planned-meals-title">On your menu</h2>
            </div>
            <span className="subtle-badge">Your plan</span>
          </div>
          <p className="panel-subtitle">
            Meals from your diet plan. Log them when you eat.
          </p>
          {mealsLoading ? (
            <div className="tracker-empty">
              <Loader2 className="spin" />
              <p>Finding your planned meals…</p>
            </div>
          ) : mealError ? (
            <div className="tracker-empty">
              <p>{mealError}</p>
              <Link to="/dietplan" className="text-button">
                Open diet plan
              </Link>
            </div>
          ) : !meals.length ? (
            <div className="tracker-empty">
              <Apple size={28} />
              <p>Your meal plan will appear here.</p>
              <Link to="/dietplan" className="text-button">
                Create your plan
              </Link>
            </div>
          ) : (
            <div className="menu-list">
              {meals.map((meal, index) => {
                const Icon = mealIcons[meal.mealType] || Apple;
                return (
                  <article className="menu-meal" key={meal._id || index}>
                    <div className="meal-heading">
                      <span className={`meal-icon meal-${meal.mealType}`}>
                        <Icon size={18} />
                      </span>
                      <h3>{meal.mealType}</h3>
                      <strong>
                        {number(meal.calories)} <small>kcal</small>
                      </strong>
                    </div>
                    <p>{meal.foods?.join(" · ")}</p>
                    <div className="meal-bottom">
                      <div className="macro-labels">
                        <span>
                          <b>P</b> {number(meal.macros?.proteins)}g
                        </span>
                        <span>
                          <b>C</b> {number(meal.macros?.carbohydrates)}g
                        </span>
                        <span>
                          <b>F</b> {number(meal.macros?.fats)}g
                        </span>
                      </div>
                      <button
                        className="meal-log-button"
                        disabled={!!pending || loading}
                        onClick={() => onMeal(meal, index)}
                        aria-label={`Log ${meal.mealType}`}
                      >
                        <Plus size={15} /> Log meal
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
          <div className="menu-footnote">
            <span className="legend-dot" />
            <p>
              Macros describe your planned meals, not your logged food totals.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default function CalorieTracker() {
  const { currentUser } = useAuth();
  const [foods, setFoods] = useState([]);
  const [totalCalories, setTotalCalories] = useState(0);
  const [targetCalories, setTargetCalories] = useState(2000);
  const [targetDraft, setTargetDraft] = useState("2000");
  const [newFood, setNewFood] = useState("");
  const [newCalories, setNewCalories] = useState("");
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mealsLoading, setMealsLoading] = useState(true);
  const [error, setError] = useState("");
  const [mealError, setMealError] = useState("");
  const [pending, setPending] = useState("");
  const [editingTarget, setEditingTarget] = useState(false);
  const [query, setQuery] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [notice, setNotice] = useState("");
  const [reload, setReload] = useState(0);
  const email = currentUser?.email;
  useEffect(() => {
    if (!email) return;
    const controller = new AbortController();
    setLoading(true);
    setMealsLoading(true);
    setError("");
    setMealError("");
    axios
      .get(`${API_BASE_URL}/calorie/tracker/${encodeURIComponent(email)}`, {
        signal: controller.signal,
      })
      .then(({ data }) => {
        setFoods(data.foods || []);
        setTotalCalories(data.dailyTotalCalories);
        setTargetCalories(data.dailyTargetCalories);
        setTargetDraft(String(data.dailyTargetCalories));
      })
      .catch((err) => {
        if (!axios.isCancel(err))
          setError(
            err.response?.data?.message ||
              "Your food log could not be loaded. Please try again.",
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    axios
      .get(`${API_BASE_URL}/plans/diet/${encodeURIComponent(email)}`, {
        signal: controller.signal,
      })
      .then(({ data }) => setDietPlan(data))
      .catch((err) => {
        if (!axios.isCancel(err))
          setMealError(
            "Your meal plan is unavailable. You can still log foods manually.",
          );
      })
      .finally(() => {
        if (!controller.signal.aborted) setMealsLoading(false);
      });
    return () => controller.abort();
  }, [email, reload]);
  const mutate = async (key, request, success, message) => {
    if (pending || !email) return;
    setPending(key);
    setError("");
    setNotice("");
    try {
      const { data } = await request();
      success(data);
      setNotice(message);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "That change could not be saved. Please try again.",
      );
    } finally {
      setPending("");
    }
  };
  const applyLog = (data) => {
    setFoods(data.foods || []);
    setTotalCalories(data.dailyTotalCalories);
  };
  const onAdd = (event) => {
    event.preventDefault();
    const calories = Number(newCalories);
    if (!newFood.trim() || !Number.isInteger(calories) || calories <= 0) return;
    mutate(
      "add",
      () =>
        axios.post(`${API_BASE_URL}/calorie/tracker/add-food`, {
          email,
          name: newFood.trim(),
          calories,
        }),
      (data) => {
        applyLog(data);
        setNewFood("");
        setNewCalories("");
      },
      "Food added to your journal.",
    );
  };
  const onDelete = (food) =>
    mutate(
      "delete",
      () =>
        axios.delete(`${API_BASE_URL}/calorie/tracker/delete-food`, {
          data: {
            email,
            foodId: food._id,
            name: food.name,
            calories: food.calories,
          },
        }),
      applyLog,
      "Food removed from your journal.",
    );
  const onMeal = (meal, index) =>
    mutate(
      `meal-${index}`,
      () =>
        axios.post(`${API_BASE_URL}/calorie/tracker/add-food`, {
          email,
          name: `${meal.mealType}: ${meal.foods.join(", ")}`,
          calories: Number(meal.calories),
        }),
      applyLog,
      "Meal added to your journal.",
    );
  const onTarget = (event) => {
    event.preventDefault();
    const target = Number(targetDraft);
    if (!Number.isInteger(target) || target <= 0) return;
    mutate(
      "target",
      () =>
        axios.put(`${API_BASE_URL}/calorie/tracker/update-target`, {
          email,
          dailyTargetCalories: target,
        }),
      (data) => {
        setTargetCalories(data.dailyTargetCalories);
        setEditingTarget(false);
      },
      "Daily target updated.",
    );
  };
  const onReset = () =>
    mutate(
      "reset",
      () => axios.post(`${API_BASE_URL}/calorie/tracker/reset`, { email }),
      () => {
        setFoods([]);
        setTotalCalories(0);
        setConfirmReset(false);
      },
      "Your food journal has been cleared.",
    );
  return renderTrackerDashboard({
    foods,
    totalCalories,
    targetCalories,
    dietPlan,
    loading,
    mealsLoading,
    error,
    mealError,
    pending,
    newFood,
    newCalories,
    targetDraft,
    editingTarget,
    query,
    confirmReset,
    notice,
    setNewFood,
    setNewCalories,
    setTargetDraft,
    setEditingTarget,
    setQuery,
    setConfirmReset,
    onAdd,
    onDelete,
    onTarget,
    onReset,
    onMeal,
    onRetry: () => setReload((value) => value + 1),
  });
}
