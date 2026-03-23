<template>
  <div class="card-carousel">
    <div
      v-if="showArrows"
      class="arrow arrow-left"
      :class="{ disabled: !canScrollLeft }"
      @click="scroll('left')"
    >
      <i class="el-icon-arrow-left"></i>
    </div>

    <div ref="container" class="container" @scroll="updateScrollState">
      <div
        v-for="item in items"
        :key="getKey(item)"
        class="card"
        :class="{ selected: isSelected(item) }"
        @click="handleSelect(item)"
      >
        <div v-if="showTitle" class="title">{{ getTitle(item) }}</div>
        <div class="image-wrap">
          <img class="image" :src="getImage(item)" :alt="getTitle(item)" />
        </div>
      </div>
    </div>

    <div
      v-if="showArrows"
      class="arrow arrow-right"
      :class="{ disabled: !canScrollRight }"
      @click="scroll('right')"
    >
      <i class="el-icon-arrow-right"></i>
    </div>
  </div>
</template>

<script>
export default {
  name: "CardCarousel",
  model: {
    prop: "value",
    event: "input",
  },
  props: {
    // [{ id, title, image, ... }]
    items: { type: Array, default: () => [] },
    // v-model：选中的 id（也可传整个对象，见 valueKey）
    value: { required: false },
    // item 的唯一键名
    itemKey: { type: String, default: "id" },
    // 标题字段名
    titleKey: { type: String, default: "title" },
    // 图片字段名
    imageKey: { type: String, default: "image" },
    // value 是对象时，用这个 key 与 item[itemKey] 比较
    valueKey: { type: String, default: "id" },
    // 是否显示标题
    showTitle: { type: Boolean, default: true },
    // 是否显示左右箭头
    showArrows: { type: Boolean, default: true },
    // 每次滚动距离（px）
    scrollStep: { type: Number, default: 280 },
  },
  data() {
    return {
      canScrollLeft: false,
      canScrollRight: false,
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.updateScrollState();
    });
    window.addEventListener("resize", this.updateScrollState, { passive: true });
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.updateScrollState);
  },
  methods: {
    getKey(item) {
      return item && item[this.itemKey] != null ? item[this.itemKey] : item;
    },
    getTitle(item) {
      return item && item[this.titleKey] != null ? item[this.titleKey] : "";
    },
    getImage(item) {
      return item && item[this.imageKey] != null ? item[this.imageKey] : "";
    },
    isSelected(item) {
      const itemId = item && item[this.itemKey];
      if (this.value == null) return false;
      // value 是对象
      if (typeof this.value === "object") {
        return this.value[this.valueKey] === itemId;
      }
      // value 是原始值
      return this.value === itemId;
    },
    handleSelect(item) {
      const nextValue = item && item[this.itemKey];
      this.$emit("input", nextValue);
      this.$emit("change", nextValue, item);
    },
    scroll(direction) {
      if (!this.$refs.container) return;
      if (direction === "left" && !this.canScrollLeft) return;
      if (direction === "right" && !this.canScrollRight) return;
      const delta = direction === "right" ? this.scrollStep : -this.scrollStep;
      this.$refs.container.scrollBy({ left: delta, behavior: "smooth" });
      setTimeout(() => this.updateScrollState(), 250);
    },
    updateScrollState() {
      const el = this.$refs.container;
      if (!el) return;
      const { scrollLeft, scrollWidth, clientWidth } = el;
      this.canScrollLeft = scrollLeft > 0;
      this.canScrollRight = scrollLeft < scrollWidth - clientWidth - 1;
    },
  },
};
</script>

<style scoped lang="scss">
.card-carousel {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 100%;
}

.container {
  flex: 1;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  padding: 4px 0;

  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.card {
  flex-shrink: 0;
  width: 270px;
  height: 166px;
  background: #242424;
  border-radius: 8px;
  padding: 4px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  &:hover {
    border-color: rgba(139, 92, 246, 0.5);
  }
}

.title {
  text-align: left;
  color: #fff;
  font-size: 14px;
  line-height: 20px;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.image-wrap {
  flex: 1;
  border-radius: 6px;
  overflow: hidden;
  background: #0a0a0a;
  display: flex;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.arrow {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, opacity 0.2s ease;
  user-select: none;

  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
    transform: scale(1.06);
  }

  &.disabled {
    opacity: 0.35;
    cursor: not-allowed;
    transform: none;
  }
}
</style>
