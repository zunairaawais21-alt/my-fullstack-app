const home = {
    template: `
    <div class="my-4">
        <div class="hero-panel mb-4">
            <div class="row align-items-center g-4">
                <div class="col-lg-8">
                    <h1 class="page-heading mb-3">Manage your workplace records</h1>
                    <p class="page-subtitle fs-5 mb-0">
                        Keep departments and employees organized from one simple dashboard.
                    </p>
                </div>
                <div class="col-lg-4 text-lg-end">
                    <router-link to="/employee" class="btn btn-primary btn-lg px-4 me-2 mb-2">
                        <i class="bi bi-person-plus me-2"></i>Employees
                    </router-link>
                    <router-link to="/department" class="btn btn-outline-primary btn-lg px-4 mb-2">
                        <i class="bi bi-building-add me-2"></i>Departments
                    </router-link>
                </div>
            </div>
        </div>

        <div class="row g-4 mb-4">
            <div class="col-md-4">
                <div class="stat-card">
                    <div class="d-flex align-items-center justify-content-between gap-3">
                        <div>
                            <div class="stat-label mb-2">Employees</div>
                            <div class="stat-value">{{ totalEmployees }}</div>
                        </div>
                        <div class="stat-icon">
                            <i class="bi bi-people-fill fs-4"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-4">
                <div class="stat-card">
                    <div class="d-flex align-items-center justify-content-between gap-3">
                        <div>
                            <div class="stat-label mb-2">Departments</div>
                            <div class="stat-value">{{ totalDepartments }}</div>
                        </div>
                        <div class="stat-icon">
                            <i class="bi bi-diagram-3-fill fs-4"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-4">
                <div class="stat-card">
                    <div class="d-flex align-items-center justify-content-between gap-3">
                        <div>
                            <div class="stat-label mb-2">Latest employee</div>
                            <h5 class="mb-0 page-heading">{{ latestEmployee }}</h5>
                        </div>
                        <div class="stat-icon">
                            <i class="bi bi-person-check-fill fs-4"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="table-card">
            <div class="table-toolbar">
                <div>
                    <h5 class="table-title">Quick actions</h5>
                    <p class="table-subtitle">Start with the task you need most often.</p>
                </div>
                <div class="d-flex flex-wrap gap-2">
                    <router-link to="/employee" class="btn btn-soft">
                        <i class="bi bi-pencil-square me-2"></i>Edit employees
                    </router-link>
                    <router-link to="/department" class="btn btn-soft">
                        <i class="bi bi-list-check me-2"></i>Review departments
                    </router-link>
                </div>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            employees: [],
            departments: []
        }
    },
    computed: {
        totalEmployees() {
            return this.employees.length;
        },
        totalDepartments() {
            return this.departments.length;
        },
        latestEmployee() {
            if (this.employees.length === 0) {
                return "No records yet";
            }

            const emp = this.employees[this.employees.length - 1];
            return emp.EmployeeName || emp.employee_name || "Employee record";
        }
    },
    methods: {
        refreshData() {
            axios.get(variables.API_URL + 'employee')
                .then((response) => {
                    this.employees = response.data;
                })
                .catch(() => {
                    this.employees = [];
                });

            axios.get(variables.API_URL + 'department')
                .then((response) => {
                    this.departments = response.data;
                })
                .catch(() => {
                    this.departments = [];
                });
        }
    },
    mounted() {
        this.refreshData();
    }
}