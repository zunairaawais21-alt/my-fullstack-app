const department = {
    template: `
    <div class="my-4">
        <div class="table-card">
            <div class="table-toolbar">
                <div>
                    <h4 class="table-title">Departments</h4>
                    <p class="table-subtitle">Search, sort, add, edit, and remove department records.</p>
                </div>
                <button type="button"
                        class="btn btn-primary px-4"
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                        @click="addClick()">
                    <i class="bi bi-plus-lg me-2"></i>Add Department
                </button>
            </div>

            <div class="p-3 border-bottom" style="border-color: var(--app-border) !important;">
                <div class="row g-3 align-items-end">
                    <div class="col-md-3">
                        <label class="form-label fw-semibold">Department ID</label>
                        <input class="form-control"
                               v-model="DepartmentIdFilter"
                               v-on:keyup="FilterFn"
                               placeholder="Filter by ID">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label fw-semibold">Department Name</label>
                        <input class="form-control"
                               v-model="DepartmentNameFilter"
                               v-on:keyup="FilterFn"
                               placeholder="Filter by name">
                    </div>
                    <div class="col-md-5 text-md-end">
                        <div class="btn-group" role="group" aria-label="Sort departments">
                            <button type="button" class="btn btn-soft" @click="SortFn('DepartmentId', true)">
                                <i class="bi bi-sort-numeric-down me-1"></i>ID
                            </button>
                            <button type="button" class="btn btn-soft" @click="SortFn('DepartmentName', true)">
                                <i class="bi bi-sort-alpha-down me-1"></i>Name
                            </button>
                            <button type="button" class="btn btn-soft" @click="SortFn('DepartmentName', false)">
                                <i class="bi bi-sort-alpha-up me-1"></i>Name
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="table-responsive">
                <table class="table app-table">
                    <thead>
                        <tr>
                            <th>Department ID</th>
                            <th>Department Name</th>
                            <th class="text-end">Options</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-if="departments.length === 0">
                            <td colspan="3" class="empty-row">No departments found.</td>
                        </tr>
                        <tr v-for="dep in departments" :key="dep.department_id || dep.departmentId">
                            <td>{{ dep.department_id || dep.departmentId }}</td>
                            <td class="fw-semibold">{{ dep.department_name || dep.departmentName }}</td>
                            <td class="text-end">
                                <button type="button"
                                        class="action-btn"
                                        title="Edit department"
                                        data-bs-toggle="modal"
                                        data-bs-target="#exampleModal"
                                        @click="editClick(dep)">
                                    <i class="bi bi-pencil-square"></i>
                                </button>

                                <button type="button"
                                        class="action-btn"
                                        title="Delete department"
                                        @click="deleteClick(dep.department_id || dep.departmentId)">
                                    <i class="bi bi-trash3"></i>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="exampleModalLabel">{{ modalTitle }}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>

                    <div class="modal-body">
                        <label class="form-label fw-semibold">Department Name</label>
                        <input type="text" class="form-control mb-4" v-model="DepartmentName" placeholder="Enter department name">

                        <button type="button"
                                v-if="DepartmentId == 0"
                                @click="createClick()"
                                class="btn btn-primary px-4"
                                data-bs-dismiss="modal">
                            Create
                        </button>

                        <button type="button"
                                v-if="DepartmentId != 0"
                                @click="updateClick()"
                                class="btn btn-primary px-4"
                                data-bs-dismiss="modal">
                            Update
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `,
    data() {
        return {
            departments: [],
            modalTitle: "",
            DepartmentId: 0,
            DepartmentName: "",
            departmentsWithoutFilter: [],
            DepartmentIdFilter: "",
            DepartmentNameFilter: ""
        }
    },
    methods: {
        refreshData() {
            axios.get(variables.API_URL + 'department')
                .then((response) => {
                    this.departments = response.data;
                    this.departmentsWithoutFilter = response.data;
                })
                .catch((error) => {
                    console.error("Department API error:", error);
                });
        },
        addClick() {
            this.modalTitle = "Add Department";
            this.DepartmentId = 0;
            this.DepartmentName = "";
        },
        editClick(dep) {
            this.modalTitle = "Edit Department";
            this.DepartmentId = dep.department_id || dep.departmentId;
            this.DepartmentName = dep.department_name || dep.departmentName;
        },
        createClick() {
            axios.post(variables.API_URL + 'department', {
                department_name: this.DepartmentName
            })
            .then((response) => {
                alert(response.data.message || "Department Added!");
                this.refreshData();
            });
        },
        updateClick() {
            axios.put(variables.API_URL + 'department/' + this.DepartmentId, {
                department_name: this.DepartmentName
            })
            .then((response) => {
                alert(response.data.message || "Department Updated!");
                this.refreshData();
            });
        },
        deleteClick(id) {
            if (!confirm("Are you sure you want to delete this department?")) {
                return;
            }

            axios.delete(variables.API_URL + 'department/' + id)
                .then((response) => {
                    alert(response.data.message || "Department Deleted!");
                    this.refreshData();
                });
        },
        FilterFn() {
            var departmentIdFilter = this.DepartmentIdFilter;
            var departmentNameFilter = this.DepartmentNameFilter;

            this.departments = this.departmentsWithoutFilter.filter(function (el) {
                var idVal = el.DepartmentId || el.department_id || el.departmentId || "";
                var nameVal = el.DepartmentName || el.department_name || el.departmentName || "";

                return idVal.toString().toLowerCase().includes(
                    departmentIdFilter.trim().toLowerCase()
                ) &&
                nameVal.toString().toLowerCase().includes(
                    departmentNameFilter.trim().toLowerCase()
                );
            });
        },
        SortFn(prop, asc) {
            this.departments = [...this.departments].sort((a, b) => {
                let key = prop.includes('Id')
                    ? ('DepartmentId' in a ? 'DepartmentId' : ('department_id' in a ? 'department_id' : 'departmentId'))
                    : ('DepartmentName' in a ? 'DepartmentName' : ('department_name' in a ? 'department_name' : 'departmentName'));

                let valA = a[key];
                let valB = b[key];

                if (typeof valA === 'string') valA = valA.toLowerCase();
                if (typeof valB === 'string') valB = valB.toLowerCase();

                if (asc) {
                    return (valA > valB) ? 1 : ((valA < valB) ? -1 : 0);
                } else {
                    return (valB > valA) ? 1 : ((valB < valA) ? -1 : 0);
                }
            });
        }
    },
    mounted() {
        this.refreshData();
    }
}