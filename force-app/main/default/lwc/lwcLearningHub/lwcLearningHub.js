import { LightningElement, track } from 'lwc';

export default class LwcLearningHub extends LightningElement {
	@track currentTopic = null;
	@track selectedView = 'home'; // home, topic, assignment, progress
	@track userProgress = {};

	topics = [
		{
			id: 'basics',
			title: 'LWC Basics',
			description: 'Get started with Lightning Web Components fundamentals',
			icon: 'utility:lightning',
			lessons: 5
		},
		{
			id: 'decorators',
			title: 'Decorators & Properties',
			description: 'Learn @wire, @track, @api and lifecycle hooks',
			icon: 'utility:settings',
			lessons: 6
		},
		{
			id: 'templates',
			title: 'Templates & Rendering',
			description: 'Master HTML templates and conditional rendering',
			icon: 'utility:filter',
			lessons: 4
		},
		{
			id: 'events',
			title: 'Events & Communication',
			description: 'Handle events and component communication patterns',
			icon: 'utility:connected_apps',
			lessons: 5
		},
		{
			id: 'apex',
			title: 'Apex Integration',
			description: 'Call Apex methods and work with server-side data',
			icon: 'utility:database',
			lessons: 5
		},
		{
			id: 'forms',
			title: 'Forms & Validation',
			description: 'Build forms with validation and error handling',
			icon: 'utility:form',
			lessons: 4
		},
		{
			id: 'datatable',
			title: 'Lightning DataTable',
			description: 'Display and manage tabular data efficiently',
			icon: 'utility:table',
			lessons: 4
		},
		{
			id: 'pagination',
			title: 'Pagination & Performance',
			description: 'Handle large datasets and optimize performance',
			icon: 'utility:bookmark',
			lessons: 3
		},
		{
			id: 'navigation',
			title: 'Navigation & Routing',
			description: 'Navigate between pages and use PageReference API',
			icon: 'utility:navigation',
			lessons: 3
		},
		{
			id: 'styling',
			title: 'Styling & CSS',
			description: 'CSS Framework and Lightning Design System',
			icon: 'utility:brush',
			lessons: 3
		},
		{
			id: 'slots',
			title: 'Slots & Composition',
			description: 'Create reusable components with slots',
			icon: 'utility:puzzle',
			lessons: 3
		},
		{
			id: 'spring2026',
			title: 'Spring 2026 Features',
			description: 'Latest features and enhancements in Spring 2026',
			icon: 'utility:rocket',
			lessons: 4
		}
	];

	connectedCallback() {
		this.loadUserProgress();
	}

	handleTopicSelect(event) {
		const topicId = event.currentTarget.dataset.topicId;
		this.currentTopic = this.topics.find(t => t.id === topicId);
		this.selectedView = 'topic';
	}

	handleAssignmentClick() {
		this.selectedView = 'assignment';
	}

	handleProgressView() {
		this.selectedView = 'progress';
	}

	handleBackToHome() {
		this.selectedView = 'home';
		this.currentTopic = null;
	}

	loadUserProgress() {
		const userId = this.getTempUserId();
		const progress = localStorage.getItem(`lwc_progress_${userId}`);
		this.userProgress = progress ? JSON.parse(progress) : {};
	}

	saveProgress(topicId, completed) {
		const userId = this.getTempUserId();
		this.userProgress[topicId] = {
			completed,
			completedDate: new Date().toISOString(),
			progress: completed ? 100 : (this.userProgress[topicId]?.progress || 0)
		};
		localStorage.setItem(`lwc_progress_${userId}`, JSON.stringify(this.userProgress));
		this.dispatchEvent(new CustomEvent('progress-updated', {
			detail: { userProgress: this.userProgress }
		}));
	}

	getTempUserId() {
		return 'temp-user-001'; // In production, use actual User ID
	}

	getTopicProgress(topicId) {
		return this.userProgress[topicId] || { completed: false, progress: 0 };
	}

	getTotalProgress() {
		const completed = Object.values(this.userProgress).filter(p => p.completed).length;
		return Math.round((completed / this.topics.length) * 100);
	}

	get isHomeView() {
		return this.selectedView === 'home';
	}

	get isTopicView() {
		return this.selectedView === 'topic';
	}

	get isAssignmentView() {
		return this.selectedView === 'assignment';
	}

	get isProgressView() {
		return this.selectedView === 'progress';
	}
}
