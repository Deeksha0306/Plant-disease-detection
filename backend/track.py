import streamlit as st
import pandas as pd
import plotly.express as px
from datetime import date, timedelta

# --- CONFIG & THEME ---
st.set_page_config(page_title="Study Streak Tracker", layout="wide")

# GitHub Green Color Palette
GITHUB_GREENS = ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39']

# --- DATA PERSISTENCE ---
def load_data():
    try:
        df = pd.read_csv("study_logs.csv", parse_dates=['date'])
        # Ensure correct types
        df['hours'] = df['hours'].astype(float)
        return df
    except FileNotFoundError:
        return pd.DataFrame(columns=['date', 'hours', 'goals_done', 'total_goals'])

# --- APP LOGIC ---
st.title("🌱 Personal Growth Heatmap")

df = load_data()

# SIDEBAR: Input Area
with st.sidebar:
    st.header("📝 Log Today's Effort")
    today = date.today()
    log_date = st.date_input("Date", today)
    hours = st.number_input("Study Hours", min_value=0.0, max_value=16.0, step=0.5)
    
    st.subheader("Daily Goals")
    g1 = st.checkbox("LeetCode/DSA Practice")
    g2 = st.checkbox("Dev/Project Work")
    g3 = st.checkbox("Core Subjects/Theory")
    
    if st.button("Save Entry"):
        completed = sum([g1, g2, g3])
        new_entry = pd.DataFrame({
            'date': [pd.to_datetime(log_date)], 
            'hours': [hours], 
            'goals_done': [completed], 
            'total_goals': [3]
        })
        # Update if date exists, otherwise append
        df = pd.concat([df, new_entry]).drop_duplicates('date', keep='last')
        df.to_csv("study_logs.csv", index=False)
        st.success("Log Updated!")
        st.rerun()

# --- DASHBOARD VISUALS ---

# 1. Quote of the Day (Motivational for those 3rd-year vibes)
quotes = {
    0: "Consistency is the DNA of mastery.",
    1: "The best time to plant a tree was 20 years ago. The second best time is now.",
    2: "Don't count the days, make the days count.",
    3: "Small daily improvements are the key to staggering long-term results.",
    4: "Your future self will thank you for the work you do today.",
    5: "Focus on the process, not the outcome.",
    6: "Code is like humor. When you have to explain it, it’s bad."
}
st.info(f"💡 **Quote of the Day:** {quotes[today.weekday()]}")

# 2. THE HEATMAP (The GitHub Look)
st.subheader("🔥 Activity Heatmap")
if not df.empty:
    # Prepare data for heatmap: Week vs Day of Week
    df['week_of_year'] = df['date'].dt.isocalendar().week
    df['day_name'] = df['date'].dt.day_name()
    day_order = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    
    # Create the matrix
    heatmap_data = df.pivot_table(index='day_name', columns='week_of_year', values='hours', aggfunc='sum').fillna(0)
    heatmap_data = heatmap_data.reindex(day_order)

    fig = px.imshow(
        heatmap_data,
        labels=dict(x="Week of Year", y="Day of Week", color="Hours"),
        x=heatmap_data.columns,
        y=heatmap_data.index,
        color_continuous_scale=GITHUB_GREENS,
        aspect="auto"
    )
    fig.update_xaxes(side="top")
    st.plotly_chart(fig, use_container_width=True)
else:
    st.warning("No data found. Start logging in the sidebar!")

# 3. STATS & GOALS
col1, col2 = st.columns(2)

with col1:
    st.subheader("📈 Weekly Progress")
    if not df.empty:
        # Show last 4 weeks
        weekly_stats = df.set_index('date').resample('W')['hours'].sum().tail(4)
        st.bar_chart(weekly_stats)

with col2:
    st.subheader("🎯 Goal Tracking")
    if not df.empty:
        total_attained = df['goals_done'].sum()
        total_possible = df['total_goals'].sum()
        ratio = total_attained / total_possible if total_possible > 0 else 0
        
        st.metric("Goals Completed", f"{int(total_attained)} / {int(total_possible)}")
        st.progress(ratio)
        st.write(f"You have achieved **{ratio*100:.1f}%** of your total set goals!")

# --- GOAL LISTS (MANUAL INPUTS) ---
st.divider()
c1, c2, c3 = st.columns(3)
with c1:
    st.markdown("### ☀️ Daily")
    st.write("- Log Study Hours\n- 2 LeetCode Problems\n- Commit to GitHub")
with c2:
    st.markdown("### 🗓️ Weekly")
    st.write("- Review DSA Patterns\n- Update Portfolio\n- 1 Mock Interview")
with c3:
    st.markdown("### 📅 Monthly")
    st.write("- Complete 1 Major Project\n- Apply to 10 Internships\n- Network with 5 Seniors")