<template>
  <div id="app">
    <header class="header">
      <div class="container">
        <h1 class="logo">🌈 KidBridge</h1>
        <p class="tagline">Connecting Kids & Families Through Services</p>
      </div>
    </header>

    <main class="main">
      <div class="container">
        <section class="hero">
          <h2>Discover Services for Your Family</h2>
          <p>Find educational, recreational, and support services tailored for children and families</p>
        </section>

        <div class="filters">
          <button 
            :class="['filter-btn', { active: selectedCategory === 'all' }]"
            @click="selectedCategory = 'all'"
          >
            All Services
          </button>
          <button 
            v-for="category in categories" 
            :key="category"
            :class="['filter-btn', { active: selectedCategory === category }]"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <div v-if="loading" class="loading">Loading services...</div>
        
        <div v-else class="services-grid">
          <div 
            v-for="service in filteredServices" 
            :key="service.id"
            class="service-card"
          >
            <div class="service-icon">{{ service.icon }}</div>
            <h3>{{ service.title }}</h3>
            <span class="category-badge">{{ service.category }}</span>
            <p class="description">{{ service.description }}</p>
            <div class="service-details">
              <div class="detail">
                <strong>Age Range:</strong> {{ service.ageRange }}
              </div>
              <div class="detail">
                <strong>Duration:</strong> {{ service.duration }}
              </div>
            </div>
          </div>
        </div>

        <div v-if="!loading && filteredServices.length === 0" class="no-results">
          No services found in this category.
        </div>
      </div>
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2024 KidBridge. Connecting families with quality services.</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      services: [],
      selectedCategory: 'all',
      loading: true,
    };
  },
  computed: {
    categories() {
      const cats = [...new Set(this.services.map(s => s.category))];
      return cats.sort();
    },
    filteredServices() {
      if (this.selectedCategory === 'all') {
        return this.services;
      }
      return this.services.filter(
        s => s.category === this.selectedCategory
      );
    },
  },
  mounted() {
    this.fetchServices();
  },
  methods: {
    async fetchServices() {
      try {
        const response = await fetch('http://localhost:3000/api/services');
        this.services = await response.json();
      } catch (error) {
        console.error('Error fetching services:', error);
        this.services = [];
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.header {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 20px 0;
}

.logo {
  font-size: 2.5rem;
  color: #667eea;
  margin-bottom: 5px;
}

.tagline {
  color: #666;
  font-size: 1.1rem;
}

.main {
  flex: 1;
  padding: 40px 0;
}

.hero {
  text-align: center;
  color: white;
  margin-bottom: 40px;
}

.hero h2 {
  font-size: 2.5rem;
  margin-bottom: 15px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.hero p {
  font-size: 1.2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

.filters {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 40px;
}

.filter-btn {
  padding: 12px 24px;
  border: 2px solid white;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.filter-btn.active {
  background: white;
  color: #667eea;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 25px;
}

.service-card {
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.service-icon {
  font-size: 3rem;
  margin-bottom: 15px;
}

.service-card h3 {
  color: #333;
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.category-badge {
  display: inline-block;
  background: #667eea;
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 0.85rem;
  margin-bottom: 15px;
}

.description {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.service-details {
  border-top: 1px solid #eee;
  padding-top: 15px;
}

.detail {
  margin-bottom: 8px;
  font-size: 0.9rem;
  color: #555;
}

.detail strong {
  color: #333;
}

.loading,
.no-results {
  text-align: center;
  color: white;
  font-size: 1.2rem;
  padding: 40px;
}

.footer {
  background: rgba(0, 0, 0, 0.2);
  color: white;
  text-align: center;
  padding: 20px 0;
  margin-top: 40px;
}

@media (max-width: 768px) {
  .hero h2 {
    font-size: 2rem;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>